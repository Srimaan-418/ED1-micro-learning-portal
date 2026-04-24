package com.klu.ed1.microlearning.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    public void sendTemporaryPassword(String toEmail, String tempPassword) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom("your_project_email@gmail.com"); // Matches your properties file
        message.setTo(toEmail);
        message.setSubject("KLH Micro-Learning: Your Account Details");
        message.setText("Welcome to the KLH Micro-Learning Portal!\n\n"
                + "Your account has been successfully verified.\n"
                + "Here is your temporary password to log in: " + tempPassword + "\n\n"
                + "Please log in and change this password as soon as possible.\n\n"
                + "Best,\nKLH Micro-Learning Team");

        mailSender.send(message);
    }
}