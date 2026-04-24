package com.klu.ed1.microlearning.controller;

import com.klu.ed1.microlearning.model.Video;
import com.klu.ed1.microlearning.repository.VideoRepository;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/videos")
@CrossOrigin(origins = "http://localhost:3000")
public class VideoController {

    private final String UPLOAD_DIR = "uploads/";
    private final VideoRepository videoRepository; // Injecting the database connection

    public VideoController(VideoRepository videoRepository) {
        this.videoRepository = videoRepository;
        try {
            Path uploadPath = Paths.get(UPLOAD_DIR);
            if (!Files.exists(uploadPath)) {
                Files.createDirectories(uploadPath);
            }
        } catch (IOException e) {
            System.err.println("Could not create upload directory!");
        }
    }

    // 1. Handle Upload & Save to Database
    @PostMapping("/upload")
    public ResponseEntity<?> uploadVideo(
            @RequestParam("file") MultipartFile file,
            @RequestParam("title") String title,
            @RequestParam("description") String description,
            @RequestParam("expertUsername") String expertUsername) {

        try {
            if (file.isEmpty()) return new ResponseEntity<>("Please select a file.", HttpStatus.BAD_REQUEST);

            // Save physical file
            String uniqueFileName = UUID.randomUUID() + "_" + file.getOriginalFilename();
            Path filePath = Paths.get(UPLOAD_DIR + uniqueFileName);
            Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

            // Save database record
            Video newVideo = new Video();
            newVideo.setTitle(title);
            newVideo.setDescription(description);
            newVideo.setFilePath(uniqueFileName); // Saving the generated filename here
            newVideo.setUploadDate(LocalDateTime.now());
            // You can also add instructor logic here later if needed
            
            videoRepository.save(newVideo);

            return new ResponseEntity<>(Map.of("message", "Video uploaded successfully!"), HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>("Failed to upload video: " + e.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    // 2. Fetch All Videos from Database
    @GetMapping("/all")
    public ResponseEntity<List<Video>> getAllVideos() {
        List<Video> videos = videoRepository.findAll();
        return new ResponseEntity<>(videos, HttpStatus.OK);
    }

    // 3. Fetch Single Video from Database
    @GetMapping("/{id}")
    public ResponseEntity<?> getVideoDetails(@PathVariable Long id) {
        Optional<Video> video = videoRepository.findById(id);
        if (video.isPresent()) {
            return new ResponseEntity<>(video.get(), HttpStatus.OK);
        } else {
            return new ResponseEntity<>(Map.of("error", "Video not found"), HttpStatus.NOT_FOUND);
        }
    }

    // 4. Stream Video File
    @GetMapping("/stream/{filename}")
    public ResponseEntity<Resource> streamVideo(@PathVariable String filename) {
        try {
            Path filePath = Paths.get(UPLOAD_DIR).resolve(filename).normalize();
            Resource resource = new UrlResource(filePath.toUri());

            if (resource.exists() || resource.isReadable()) {
                return ResponseEntity.ok()
                        .contentType(MediaType.parseMediaType("video/mp4"))
                        .header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=\"" + resource.getFilename() + "\"")
                        .body(resource);
            } else {
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(null);
            }
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
        
    }
}