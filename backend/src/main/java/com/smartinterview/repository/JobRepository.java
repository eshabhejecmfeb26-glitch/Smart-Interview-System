package com.smartinterview.repository;

import com.smartinterview.entity.Job;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface JobRepository extends JpaRepository<Job, Integer> {
    List<Job> findByStatus(Job.JobStatus status);
    List<Job> findByCreatedBy(Integer createdBy);
}
