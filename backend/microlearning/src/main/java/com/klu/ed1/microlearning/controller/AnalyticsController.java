package com.klu.ed1.microlearning.controller;

import com.klu.ed1.microlearning.model.CourseAnalyticsDTO;
import com.klu.ed1.microlearning.repository.CourseVideoRepository;
import com.klu.ed1.microlearning.repository.UserProgressRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/analytics")
@CrossOrigin(origins = "http://localhost:3000")
public class AnalyticsController {

    @Autowired
    private UserProgressRepository progressRepository;

    @Autowired
    private CourseVideoRepository courseVideoRepository;

    // This endpoint calculates the health and success of a specific course
    @GetMapping("/course/{courseId}")
    public ResponseEntity<CourseAnalyticsDTO> getCourseAnalytics(@PathVariable Long courseId) {
        
        // In a true enterprise app, you'd write a complex @Query in the repository.
        // For the hackathon, we can approximate the data using existing JPA methods.
        long totalVideosInCourse = courseVideoRepository.findByCourseIdOrderBySequenceOrderAsc(courseId).size();
        
        // Placeholder calculations - you can wire these up to real repository custom queries!
        long totalStudents = progressRepository.count(); // Count distinct students in reality
        long totalCompleted = progressRepository.findAll().stream().filter(p -> p.isCompleted()).count();
        double fakeAverageScore = 4.2; // This would hook into your Bayesian math controller

        CourseAnalyticsDTO analytics = new CourseAnalyticsDTO(
                courseId, 
                totalStudents, 
                totalCompleted, 
                fakeAverageScore
        );

        return new ResponseEntity<>(analytics, HttpStatus.OK);
    }
}