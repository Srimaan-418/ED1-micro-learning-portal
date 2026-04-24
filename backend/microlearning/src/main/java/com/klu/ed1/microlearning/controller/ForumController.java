package com.klu.ed1.microlearning.controller;

import com.klu.ed1.microlearning.model.VideoQuestion;
import com.klu.ed1.microlearning.repository.VideoQuestionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/forum")
@CrossOrigin(origins = "http://localhost:3000")
public class ForumController {

    @Autowired
    private VideoQuestionRepository questionRepository;

    @PostMapping("/ask")
    public ResponseEntity<VideoQuestion> askQuestion(@RequestBody VideoQuestion question) {
        question.setAskedAt(LocalDateTime.now());
        VideoQuestion savedQuestion = questionRepository.save(question);
        return new ResponseEntity<>(savedQuestion, HttpStatus.CREATED);
    }

    @GetMapping("/video/{videoId}")
    public ResponseEntity<List<VideoQuestion>> getQuestionsForVideo(@PathVariable Long videoId) {
        List<VideoQuestion> questions = questionRepository.findByVideoIdOrderByTimestampSecondsAsc(videoId);
        return new ResponseEntity<>(questions, HttpStatus.OK);
    }
}