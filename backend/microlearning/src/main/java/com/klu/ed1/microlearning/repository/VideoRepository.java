package com.klu.ed1.microlearning.repository;

import com.klu.ed1.microlearning.model.Video;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface VideoRepository extends JpaRepository<Video, Long> {
    // JpaRepository gives you findAll(), findById(), and save() automatically!
}