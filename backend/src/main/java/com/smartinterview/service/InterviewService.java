package com.smartinterview.service;

import com.smartinterview.dto.InterviewDTO;
import com.smartinterview.entity.Interview;
import com.smartinterview.repository.ApplicationRepository;
import com.smartinterview.repository.InterviewRepository;
import com.smartinterview.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class InterviewService {

    private final InterviewRepository interviewRepository;
    private final ApplicationRepository applicationRepository;
    private final UserRepository userRepository;

    @Transactional(readOnly = true)
    public List<InterviewDTO> getAllInterviews() {
        return interviewRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<InterviewDTO> getInterviewsByInterviewerId(Integer interviewerId) {
        return interviewRepository.findByInterviewerId(interviewerId).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<InterviewDTO> getInterviewsByApplicationId(Integer applicationId) {
        return interviewRepository.findByApplicationId(applicationId).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<InterviewDTO> getInterviewsByStatus(Interview.InterviewStatus status) {
        return interviewRepository.findByStatus(status).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public InterviewDTO getInterviewById(Integer id) {
        Interview interview = interviewRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Interview not found"));

        return convertToDTO(interview);
    }

    public InterviewDTO createInterview(InterviewDTO interviewDTO) {
        applicationRepository.findById(interviewDTO.getApplicationId())
                .orElseThrow(() -> new RuntimeException("Application not found"));

        userRepository.findById(interviewDTO.getInterviewerId())
                .orElseThrow(() -> new RuntimeException("Interviewer not found"));

        Interview interview = new Interview();

        interview.setApplicationId(interviewDTO.getApplicationId());
        interview.setInterviewerId(interviewDTO.getInterviewerId());
        interview.setInterviewDate(interviewDTO.getInterviewDate());
        interview.setInterviewTime(interviewDTO.getInterviewTime());
        interview.setMeetingLink(interviewDTO.getMeetingLink());
        interview.setStatus(Interview.InterviewStatus.SCHEDULED);

        Interview savedInterview = interviewRepository.save(interview);

        return convertToDTO(savedInterview);
    }

    public InterviewDTO updateInterview(Integer id, InterviewDTO interviewDTO) {
        Interview interview = interviewRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Interview not found"));

        if (interviewDTO.getInterviewDate() != null) {
            interview.setInterviewDate(interviewDTO.getInterviewDate());
        }

        if (interviewDTO.getInterviewTime() != null) {
            interview.setInterviewTime(interviewDTO.getInterviewTime());
        }

        if (interviewDTO.getMeetingLink() != null) {
            interview.setMeetingLink(interviewDTO.getMeetingLink());
        }

        if (interviewDTO.getStatus() != null) {
            interview.setStatus(interviewDTO.getStatus());
        }

        Interview updatedInterview = interviewRepository.save(interview);

        return convertToDTO(updatedInterview);
    }

    public void deleteInterview(Integer id) {
        if (!interviewRepository.existsById(id)) {
            throw new RuntimeException("Interview not found");
        }

        interviewRepository.deleteById(id);
    }

    private InterviewDTO convertToDTO(Interview interview) {
        InterviewDTO dto = new InterviewDTO();

        dto.setInterviewId(interview.getInterviewId());
        dto.setApplicationId(interview.getApplicationId());
        dto.setInterviewerId(interview.getInterviewerId());
        dto.setInterviewDate(interview.getInterviewDate());
        dto.setInterviewTime(interview.getInterviewTime());
        dto.setMeetingLink(interview.getMeetingLink());
        dto.setStatus(interview.getStatus());

        if (interview.getInterviewer() != null) {
            dto.setInterviewerName(interview.getInterviewer().getFullName());
        }

        if (interview.getApplication() != null) {
            if (interview.getApplication().getCandidate() != null &&
                    interview.getApplication().getCandidate().getUser() != null) {

                dto.setCandidateName(
                        interview.getApplication().getCandidate().getUser().getFullName()
                );
            }

            if (interview.getApplication().getJob() != null) {
                dto.setJobTitle(interview.getApplication().getJob().getTitle());
            }
        }

        return dto;
    }
}