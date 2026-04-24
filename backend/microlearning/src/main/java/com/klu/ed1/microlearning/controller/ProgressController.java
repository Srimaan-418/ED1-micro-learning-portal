package com.klu.ed1.microlearning.controller;

import com.klu.ed1.microlearning.model.VideoProgress;
import com.klu.ed1.microlearning.repository.VideoProgressRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/progress")
@CrossOrigin(origins = "http://localhost:3000")
public class ProgressController {

    @Autowired
    private VideoProgressRepository progressRepository;

    // React will call this when the student opens a video
    @PostMapping("/mark")
    public ResponseEntity<?> markAsWatched(@RequestParam Long userId, @RequestParam Long videoId) {
        
        Optional<VideoProgress> existing = progressRepository.findByUserIdAndVideoId(userId, videoId);
        
        // Only save it if they haven't watched it before!
        if (existing.isEmpty()) {
            VideoProgress progress = new VideoProgress();
            progress.setUserId(userId);
            progress.setVideoId(videoId);
            progressRepository.save(progress);
            return new ResponseEntity<>("Progress recorded!", HttpStatus.CREATED);
        }
        
        return new ResponseEntity<>("Already watched.", HttpStatus.OK);
    }

    // React will call this to display the student's stats
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<VideoProgress>> getUserProgress(@PathVariable Long userId) {
        return new ResponseEntity<>(progressRepository.findByUserId(userId), HttpStatus.OK);
    }
}