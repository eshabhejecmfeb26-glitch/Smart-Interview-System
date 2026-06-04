package com.smartinterview.controller;

import com.smartinterview.dto.ApiResponse;
import com.smartinterview.dto.JobDTO;
import com.smartinterview.service.JobService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/jobs")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class JobController {

    private final JobService jobService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<JobDTO>>> getAllJobs() {
        List<JobDTO> jobs = jobService.getAllJobs();
        return ResponseEntity.ok(ApiResponse.success(jobs));
    }

    @GetMapping("/active")
    public ResponseEntity<ApiResponse<List<JobDTO>>> getActiveJobs() {
        List<JobDTO> jobs = jobService.getActiveJobs();
        return ResponseEntity.ok(ApiResponse.success(jobs));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<JobDTO>> getJobById(@PathVariable Integer id) {
        JobDTO job = jobService.getJobById(id);
        return ResponseEntity.ok(ApiResponse.success(job));
    }

    @PostMapping
    @PreAuthorize("hasRole('HR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<JobDTO>> createJob(@RequestBody JobDTO jobDTO, Authentication authentication) {
        Integer userId = ((com.smartinterview.entity.User) authentication.getPrincipal()).getUserId();
        JobDTO job = jobService.createJob(jobDTO, userId);
        return ResponseEntity.ok(ApiResponse.success("Job created successfully", job));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('HR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<JobDTO>> updateJob(@PathVariable Integer id, @RequestBody JobDTO jobDTO) {
        JobDTO job = jobService.updateJob(id, jobDTO);
        return ResponseEntity.ok(ApiResponse.success("Job updated successfully", job));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('HR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Void>> deleteJob(@PathVariable Integer id) {
        jobService.deleteJob(id);
        return ResponseEntity.ok(ApiResponse.success("Job deleted successfully", null));
    }
}
