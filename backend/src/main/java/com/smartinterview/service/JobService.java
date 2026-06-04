package com.smartinterview.service;

import com.smartinterview.dto.JobDTO;
import com.smartinterview.entity.Job;
import com.smartinterview.entity.User;
import com.smartinterview.repository.JobRepository;
import com.smartinterview.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class JobService {

    private final JobRepository jobRepository;
    private final UserRepository userRepository;

    public List<JobDTO> getAllJobs() {
        return jobRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public List<JobDTO> getActiveJobs() {
        return jobRepository.findByStatus(Job.JobStatus.ACTIVE).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public JobDTO getJobById(Integer id) {
        Job job = jobRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Job not found"));
        return convertToDTO(job);
    }

    public JobDTO createJob(JobDTO jobDTO, Integer createdBy) {
        Job job = new Job();
        job.setTitle(jobDTO.getTitle());
        job.setDescription(jobDTO.getDescription());
        job.setSalary(jobDTO.getSalary());
        job.setLocation(jobDTO.getLocation());
        job.setExperienceRequired(jobDTO.getExperienceRequired());
        job.setStatus(jobDTO.getStatus() != null ? jobDTO.getStatus() : Job.JobStatus.ACTIVE);
        job.setCreatedBy(createdBy);

        Job savedJob = jobRepository.save(job);
        return convertToDTO(savedJob);
    }

    public JobDTO updateJob(Integer id, JobDTO jobDTO) {
        Job job = jobRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Job not found"));

        job.setTitle(jobDTO.getTitle());
        job.setDescription(jobDTO.getDescription());
        job.setSalary(jobDTO.getSalary());
        job.setLocation(jobDTO.getLocation());
        job.setExperienceRequired(jobDTO.getExperienceRequired());
        job.setStatus(jobDTO.getStatus());

        Job updatedJob = jobRepository.save(job);
        return convertToDTO(updatedJob);
    }

    public void deleteJob(Integer id) {
        if (!jobRepository.existsById(id)) {
            throw new RuntimeException("Job not found");
        }
        jobRepository.deleteById(id);
    }

    private JobDTO convertToDTO(Job job) {
        JobDTO dto = new JobDTO();
        dto.setJobId(job.getJobId());
        dto.setTitle(job.getTitle());
        dto.setDescription(job.getDescription());
        dto.setSalary(job.getSalary());
        dto.setLocation(job.getLocation());
        dto.setExperienceRequired(job.getExperienceRequired());
        dto.setStatus(job.getStatus());
        dto.setCreatedBy(job.getCreatedBy());
        dto.setCreatedAt(job.getCreatedAt());

        if (job.getCreator() != null) {
            dto.setCreatorName(job.getCreator().getFullName());
        } else if (job.getCreatedBy() != null) {
            User user = userRepository.findById(job.getCreatedBy()).orElse(null);
            if (user != null) {
                dto.setCreatorName(user.getFullName());
            }
        }

        return dto;
    }
}
