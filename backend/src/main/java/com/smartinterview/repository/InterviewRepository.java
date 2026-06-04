package com.smartinterview.repository;

import com.smartinterview.entity.Interview;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface InterviewRepository extends JpaRepository<Interview, Integer> {
    List<Interview> findByInterviewerId(Integer interviewerId);
    List<Interview> findByApplicationId(Integer applicationId);
    List<Interview> findByStatus(Interview.InterviewStatus status);
}
