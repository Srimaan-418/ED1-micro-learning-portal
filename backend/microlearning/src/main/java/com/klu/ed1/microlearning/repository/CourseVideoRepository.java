package com.klu.ed1.microlearning.repository;

import com.klu.ed1.microlearning.model.CourseVideo;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface CourseVideoRepository extends JpaRepository<CourseVideo, Long> {
    List<CourseVideo> findByCourseIdOrderBySequenceOrderAsc(Long courseId);
}