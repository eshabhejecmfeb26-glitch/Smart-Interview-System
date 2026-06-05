package com.smartinterview.service;

import com.smartinterview.dto.ApplicationDTO;
import com.smartinterview.entity.Application;
import com.smartinterview.entity.CandidateProfile;
import com.smartinterview.repository.ApplicationRepository;
import com.smartinterview.repository.CandidateProfileRepository;
import com.smartinterview.repository.JobRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ApplicationService {

    private final ApplicationRepository applicationRepository;
    private final CandidateProfileRepository profileRepository;
    private final JobRepository jobRepository;

    public List<ApplicationDTO> getAllApplications() {
        return applicationRepository.findAll()
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    // FIXED METHOD
    public List<ApplicationDTO> getApplicationsByCandidateId(Integer userId) {

        CandidateProfile profile = profileRepository.findByUserId(userId)
                .orElseThrow(() ->
                        new RuntimeException("Candidate profile not found"));

        return applicationRepository
                .findByCandidateId(profile.getCandidateId())
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public List<ApplicationDTO> getApplicationsByJobId(Integer jobId) {
        return applicationRepository.findByJobId(jobId)
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public List<ApplicationDTO> getApplicationsByStatus(
            Application.ApplicationStatus status) {

        return applicationRepository.findByStatus(status)
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public ApplicationDTO getApplicationById(Integer id) {

        Application application = applicationRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Application not found"));

        return convertToDTO(application);
    }

    // FIXED METHOD
    public ApplicationDTO createApplication(Integer userId, Integer jobId) {

        CandidateProfile profile = profileRepository.findByUserId(userId)
                .orElseThrow(() ->
                        new RuntimeException("Candidate profile not found"));

        Integer candidateProfileId = profile.getCandidateId();

        if (applicationRepository
                .findByCandidateIdAndJobId(candidateProfileId, jobId)
                .isPresent()) {

            throw new RuntimeException(
                    "Application already exists for this job");
        }

        jobRepository.findById(jobId)
                .orElseThrow(() ->
                        new RuntimeException("Job not found"));

        Application application = new Application();
        application.setCandidateId(candidateProfileId);
        application.setJobId(jobId);
        application.setStatus(Application.ApplicationStatus.APPLIED);

        Application savedApplication =
                applicationRepository.save(application);

        return convertToDTO(savedApplication);
    }

    public ApplicationDTO updateApplicationStatus(
            Integer id,
            Application.ApplicationStatus status) {

        Application application = applicationRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Application not found"));

        application.setStatus(status);

        Application updatedApplication =
                applicationRepository.save(application);

        return convertToDTO(updatedApplication);
    }

    public void deleteApplication(Integer id) {

        if (!applicationRepository.existsById(id)) {
            throw new RuntimeException("Application not found");
        }

        applicationRepository.deleteById(id);
    }

    private ApplicationDTO convertToDTO(Application application) {

        ApplicationDTO dto = new ApplicationDTO();

        dto.setApplicationId(application.getApplicationId());
        dto.setCandidateId(application.getCandidateId());
        dto.setJobId(application.getJobId());

        if (application.getCreatedAt() != null) {
            dto.setApplicationDate(application.getCreatedAt());
        }

        dto.setStatus(application.getStatus());

        if (application.getCandidate() != null
                && application.getCandidate().getUser() != null) {

            dto.setCandidateName(
                    application.getCandidate()
                            .getUser()
                            .getFullName()
            );
        }

        if (application.getJob() != null) {
            dto.setJobTitle(application.getJob().getTitle());
        }

        return dto;
    }
}