package com.klu.ed1.microlearning.repository;

import com.klu.ed1.microlearning.model.UserProgress;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface UserProgressRepository extends JpaRepository<UserProgress, Long> {
    // Finds a specific student's progress on a specific video
    Optional<UserProgress> findByStudentIdAndVideoId(Long studentId, Long videoId);
}