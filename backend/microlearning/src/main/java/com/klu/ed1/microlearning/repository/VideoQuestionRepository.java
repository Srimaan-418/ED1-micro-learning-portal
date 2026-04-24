package com.klu.ed1.microlearning.repository;

import com.klu.ed1.microlearning.model.VideoQuestion;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface VideoQuestionRepository extends JpaRepository<VideoQuestion, Long> {
    List<VideoQuestion> findByVideoIdOrderByTimestampSecondsAsc(Long videoId);
}