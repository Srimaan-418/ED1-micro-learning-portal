package com.klu.ed1.microlearning.repository;

import com.klu.ed1.microlearning.model.VideoProgress;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface VideoProgressRepository extends JpaRepository<VideoProgress, Long> {
    // Finds out if a specific user watched a specific video
    Optional<VideoProgress> findByUserIdAndVideoId(Long userId, Long videoId);
    
    // Gets a list of ALL videos a user has watched (for their dashboard stats later)
    List<VideoProgress> findByUserId(Long userId);
}