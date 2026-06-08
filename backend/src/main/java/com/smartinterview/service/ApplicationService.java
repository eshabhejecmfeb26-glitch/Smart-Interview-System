package com.smartinterview.service;

import com.smartinterview.dto.ApplicationDTO;
import com.smartinterview.entity.Application;
import com.smartinterview.entity.CandidateProfile;
import com.smartinterview.repository.ApplicationRepository;
import com.smartinterview.repository.CandidateProfileRepository;
import com.smartinterview.repository.JobRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class ApplicationService {

    private final ApplicationRepository applicationRepository;
    private final CandidateProfileRepository profileRepository;
    private final JobRepository jobRepository;

    @Transactional(readOnly = true)
    public List<ApplicationDTO> getAllApplications() {
        return applicationRepository.findAll()
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<ApplicationDTO> getApplicationsByCandidateId(Integer userId) {

        Optional<CandidateProfile> profileOpt =
                profileRepository.findByUserId(userId);

        Integer candidateProfileId = profileOpt
                .map(CandidateProfile::getCandidateId)
                .orElse(null);

        List<Application> applications;

        if (candidateProfileId != null) {
            applications = applicationRepository.findByCandidateId(candidateProfileId);
        } else {
            applications = applicationRepository.findAll()
                    .stream()
                    .filter(app -> app.getCandidateId().equals(userId))
                    .toList();
        }

        return applications.stream()
                .map(this::convertToDTO)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<ApplicationDTO> getApplicationsByJobId(Integer jobId) {
        return applicationRepository.findByJobId(jobId)
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<ApplicationDTO> getApplicationsByStatus(Application.ApplicationStatus status) {
        return applicationRepository.findByStatus(status)
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public ApplicationDTO getApplicationById(Integer id) {

        Application application = applicationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Application not found"));

        return convertToDTO(application);
    }

    public ApplicationDTO createApplication(Integer userId, Integer jobId) {

        Optional<CandidateProfile> profileOpt =
                profileRepository.findByUserId(userId);

        if (profileOpt.isEmpty()) {
            throw new RuntimeException("Candidate profile not found");
        }

        Integer candidateProfileId = profileOpt.get().getCandidateId();

        if (applicationRepository
                .findByCandidateIdAndJobId(candidateProfileId, jobId)
                .isPresent()) {

            throw new RuntimeException("Application already exists for this job");
        }

        jobRepository.findById(jobId)
                .orElseThrow(() -> new RuntimeException("Job not found"));

        Application application = new Application();
        application.setCandidateId(candidateProfileId);
        application.setJobId(jobId);
        application.setStatus(Application.ApplicationStatus.APPLIED);

        Application savedApplication = applicationRepository.save(application);

        return convertToDTO(savedApplication);
    }

    public ApplicationDTO updateApplicationStatus(Integer id,
                                                   Application.ApplicationStatus status) {

        Application application = applicationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Application not found"));

        application.setStatus(status);

        return convertToDTO(applicationRepository.save(application));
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
        dto.setStatus(application.getStatus());

        if (application.getCreatedAt() != null) {
            dto.setApplicationDate(application.getCreatedAt());
        }

        String candidateName = "Unknown";

        if (application.getCandidate() != null
                && application.getCandidate().getUser() != null
                && application.getCandidate().getUser().getFullName() != null) {

            candidateName = application.getCandidate().getUser().getFullName();
        }

        dto.setCandidateName(candidateName);

        String jobTitle = "Unknown";

        if (application.getJob() != null
                && application.getJob().getTitle() != null) {

            jobTitle = application.getJob().getTitle();
        }

        dto.setJobTitle(jobTitle);

        return dto;
    }
}