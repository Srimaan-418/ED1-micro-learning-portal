package com.klu.ed1.microlearning.controller;

import com.klu.ed1.microlearning.model.User;
import com.klu.ed1.microlearning.repository.UserRepository;
import com.klu.ed1.microlearning.service.EmailService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private EmailService emailService;

    @PostMapping("/domain-login")
    public ResponseEntity<?> domainLogin(@RequestBody User requestUser) {
        String email = requestUser.getUsername();
        String rawPassword = requestUser.getPassword();

        // CHANGED: Removed the strict @klh.edu.in check so personal emails can register as EXPERT
        if (email == null || email.trim().isEmpty()) {
            return new ResponseEntity<>("Email cannot be empty.", HttpStatus.BAD_REQUEST);
        }

        Optional<User> existingUser = userRepository.findByUsername(email);

        // 1. BRAND NEW USER: Generate Password and Email it
        if (existingUser.isEmpty()) {
            User newUser = new User();
            newUser.setUsername(email);

            // Generate a random 8-character password
            String generatedTempPassword = UUID.randomUUID().toString().substring(0, 8);
            newUser.setPassword(passwordEncoder.encode(generatedTempPassword));

            String prefix = email.split("@")[0];
            // If it's exactly 10 digits, it's a student. Otherwise, it's an expert/instructor.
            if (prefix.matches("^[0-9]{10}$")) {
                newUser.setRole("STUDENT");
            } else {
                newUser.setRole("EXPERT");
            }
            
            userRepository.save(newUser);

            // Send the physical email with the UNENCODED password
            try {
                emailService.sendTemporaryPassword(email, generatedTempPassword);
            } catch (Exception e) {
                return new ResponseEntity<>("Account created, but failed to send email. Check SMTP settings.", HttpStatus.INTERNAL_SERVER_ERROR);
            }

            // Tell React to show the "Email Sent" message
            return new ResponseEntity<>("Account created", HttpStatus.CREATED);
        }

        // 2. EXISTING USER: Handle standard login
        User user = existingUser.get();
        
        if (rawPassword.equals("temp-init-password")) {
            return new ResponseEntity<>("User exists, please provide password", HttpStatus.UNAUTHORIZED);
        }

        if (passwordEncoder.matches(rawPassword, user.getPassword())) {
            user.setPassword(""); // Don't send the hashed password back to the frontend
            return new ResponseEntity<>(user, HttpStatus.OK);
        } else {
            return new ResponseEntity<>("Incorrect password", HttpStatus.UNAUTHORIZED);
        }
    }

    @PostMapping("/change-password")
    public ResponseEntity<?> changePassword(@RequestBody java.util.Map<String, String> request) {
        String username = request.get("username");
        String oldPassword = request.get("oldPassword");
        String newPassword = request.get("newPassword");

        Optional<User> existingUser = userRepository.findByUsername(username);
        if (existingUser.isEmpty()) {
            return new ResponseEntity<>("User not found", HttpStatus.NOT_FOUND);
        }

        User user = existingUser.get();
        
        // Verify the old password matches what is in the database
        if (!passwordEncoder.matches(oldPassword, user.getPassword())) {
            return new ResponseEntity<>("Incorrect current password", HttpStatus.UNAUTHORIZED);
        }

        // Save the new encrypted password
        user.setPassword(passwordEncoder.encode(newPassword));
        userRepository.save(user);
        
        return new ResponseEntity<>("Password updated successfully", HttpStatus.OK);
    }
}