package com.smartinterview.repository;

import com.smartinterview.entity.Application;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ApplicationRepository extends JpaRepository<Application, Integer> {

    List<Application> findByCandidateId(Integer candidateId);

    List<Application> findByJobId(Integer jobId);

    List<Application> findByStatus(Application.ApplicationStatus status);

    Optional<Application> findByCandidateIdAndJobId(
            Integer candidateId,
            Integer jobId
    );

    void deleteByCandidateId(Integer candidateId);
}