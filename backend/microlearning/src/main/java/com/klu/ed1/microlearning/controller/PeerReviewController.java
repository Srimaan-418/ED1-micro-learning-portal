package com.klu.ed1.microlearning.controller;

import com.klu.ed1.microlearning.model.PeerReview;
import com.klu.ed1.microlearning.repository.PeerReviewRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/reviews")
@CrossOrigin(origins = "http://localhost:3000")
public class PeerReviewController {

    @Autowired
    private PeerReviewRepository reviewRepository;

    @PostMapping("/submit")
    public ResponseEntity<PeerReview> submitReview(@RequestBody PeerReview review) {
        review.setReviewDate(LocalDateTime.now());
        PeerReview savedReview = reviewRepository.save(review);
        return new ResponseEntity<>(savedReview, HttpStatus.CREATED);
    }

    // Advanced Mathematical Algorithm for Scoring
    @GetMapping("/score/{submissionId}")
    public ResponseEntity<Double> getBayesianScore(@PathVariable Long submissionId) {
        List<PeerReview> reviews = reviewRepository.findBySubmissionId(submissionId);
        
        if (reviews.isEmpty()) {
            return new ResponseEntity<>(0.0, HttpStatus.OK);
        }

        long v = reviews.size(); // number of reviews
        double R = reviews.stream().mapToDouble(PeerReview::getScore).average().orElse(0.0); // average rating
        long m = 5; // minimum reviews required to be fully confident
        double C = 3.0; // mean rating across all videos

        // Bayesian Average Formula
        double bayesianScore = ((double) v / (v + m)) * R + ((double) m / (v + m)) * C;

        return new ResponseEntity<>(bayesianScore, HttpStatus.OK);
    }
}