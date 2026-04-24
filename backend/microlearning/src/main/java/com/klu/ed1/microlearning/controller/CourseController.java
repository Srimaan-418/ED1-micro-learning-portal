package com.klu.ed1.microlearning.controller;

import com.klu.ed1.microlearning.model.Course;
import com.klu.ed1.microlearning.model.CourseVideo;
import com.klu.ed1.microlearning.repository.CourseRepository;
import com.klu.ed1.microlearning.repository.CourseVideoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/courses")
@CrossOrigin(origins = "http://localhost:3000")
public class CourseController {

    @Autowired
    private CourseRepository courseRepository;

    @Autowired
    private CourseVideoRepository courseVideoRepository;

    @PostMapping("/create")
    public ResponseEntity<Course> createCourse(@RequestBody Course course) {
        Course savedCourse = courseRepository.save(course);
        return new ResponseEntity<>(savedCourse, HttpStatus.CREATED);
    }

    @PostMapping("/{courseId}/add-video")
    public ResponseEntity<CourseVideo> addVideoToCourse(
            @PathVariable Long courseId,
            @RequestBody CourseVideo courseVideo) {
        courseVideo.setCourseId(courseId);
        CourseVideo savedLink = courseVideoRepository.save(courseVideo);
        return new ResponseEntity<>(savedLink, HttpStatus.CREATED);
    }

    @GetMapping("/{courseId}/curriculum")
    public ResponseEntity<List<CourseVideo>> getCourseCurriculum(@PathVariable Long courseId) {
        List<CourseVideo> curriculum = courseVideoRepository.findByCourseIdOrderBySequenceOrderAsc(courseId);
        return new ResponseEntity<>(curriculum, HttpStatus.OK);
    }
}