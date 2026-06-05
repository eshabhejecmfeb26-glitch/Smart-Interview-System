package com.smartinterview.repository;

import com.smartinterview.entity.Interview;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import jakarta.transaction.Transactional;
import java.util.List;

@Repository
public interface InterviewRepository extends JpaRepository<Interview, Integer> {

    List<Interview> findByInterviewerId(Integer interviewerId);

    List<Interview> findByApplicationId(Integer applicationId);

    List<Interview> findByStatus(Interview.InterviewStatus status);

    @Modifying
    @Transactional
    @Query("""
            DELETE FROM Interview i
            WHERE i.applicationId IN
            (
                SELECT a.applicationId
                FROM Application a
                WHERE a.candidateId = :candidateId
            )
           """)
    void deleteByCandidateId(@Param("candidateId") Integer candidateId);
}