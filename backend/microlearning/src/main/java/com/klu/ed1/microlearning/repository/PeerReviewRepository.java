package com.klu.ed1.microlearning.repository;

import com.klu.ed1.microlearning.model.PeerReview;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface PeerReviewRepository extends JpaRepository<PeerReview, Long> {
    // Custom query to find all reviews for a specific video
    List<PeerReview> findBySubmissionId(Long submissionId);
}