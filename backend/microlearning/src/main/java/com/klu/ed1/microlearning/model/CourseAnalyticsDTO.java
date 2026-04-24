package com.klu.ed1.microlearning.model;

public class CourseAnalyticsDTO {
    private Long courseId;
    private long totalStudents;
    private long totalCompletedVideos;
    private double averageCourseScore;

    public CourseAnalyticsDTO(Long courseId, long totalStudents, long totalCompletedVideos, double averageCourseScore) {
        this.courseId = courseId;
        this.totalStudents = totalStudents;
        this.totalCompletedVideos = totalCompletedVideos;
        this.averageCourseScore = averageCourseScore;
    }

    // Getters and Setters
    public Long getCourseId() { return courseId; }
    public void setCourseId(Long courseId) { this.courseId = courseId; }

    public long getTotalStudents() { return totalStudents; }
    public void setTotalStudents(long totalStudents) { this.totalStudents = totalStudents; }

    public long getTotalCompletedVideos() { return totalCompletedVideos; }
    public void setTotalCompletedVideos(long totalCompletedVideos) { this.totalCompletedVideos = totalCompletedVideos; }

    public double getAverageCourseScore() { return averageCourseScore; }
    public void setAverageCourseScore(double averageCourseScore) { this.averageCourseScore = averageCourseScore; }
}