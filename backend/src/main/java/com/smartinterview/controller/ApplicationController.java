package com.smartinterview.controller;

import com.smartinterview.dto.ApiResponse;
import com.smartinterview.dto.ApplicationDTO;
import com.smartinterview.entity.Application;
import com.smartinterview.service.ApplicationService;

import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/applications")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class ApplicationController {

    private final ApplicationService applicationService;

    @GetMapping
    @PreAuthorize("hasRole('HR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<List<ApplicationDTO>>> getAllApplications() {

        List<ApplicationDTO> applications =
                applicationService.getAllApplications();

        return ResponseEntity.ok(
                ApiResponse.success(applications)
        );
    }

    @GetMapping("/candidate/{candidateId}")
    @PreAuthorize("hasRole('CANDIDATE') or hasRole('HR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<List<ApplicationDTO>>> getApplicationsByCandidateId(
            @PathVariable Integer candidateId) {

        List<ApplicationDTO> applications =
                applicationService.getApplicationsByCandidateId(candidateId);

        return ResponseEntity.ok(
                ApiResponse.success(applications)
        );
    }

    @GetMapping("/job/{jobId}")
    @PreAuthorize("hasRole('HR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<List<ApplicationDTO>>> getApplicationsByJobId(
            @PathVariable Integer jobId) {

        List<ApplicationDTO> applications =
                applicationService.getApplicationsByJobId(jobId);

        return ResponseEntity.ok(
                ApiResponse.success(applications)
        );
    }

    @GetMapping("/status/{status}")
    @PreAuthorize("hasRole('HR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<List<ApplicationDTO>>> getApplicationsByStatus(
            @PathVariable Application.ApplicationStatus status) {

        List<ApplicationDTO> applications =
                applicationService.getApplicationsByStatus(status);

        return ResponseEntity.ok(
                ApiResponse.success(applications)
        );
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasRole('CANDIDATE') or hasRole('HR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<ApplicationDTO>> getApplicationById(
            @PathVariable Integer id) {

        ApplicationDTO application =
                applicationService.getApplicationById(id);

        return ResponseEntity.ok(
                ApiResponse.success(application)
        );
    }

    @PostMapping
    @PreAuthorize("hasRole('CANDIDATE')")
    public ResponseEntity<ApiResponse<ApplicationDTO>> createApplication(
            @RequestParam Integer candidateId,
            @RequestParam Integer jobId) {

        ApplicationDTO application =
                applicationService.createApplication(candidateId, jobId);

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Application submitted successfully",
                        application
                )
        );
    }

    @PutMapping("/{id}/status")
    @PreAuthorize("hasRole('HR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<ApplicationDTO>> updateApplicationStatus(
            @PathVariable Integer id,
            @RequestParam Application.ApplicationStatus status) {

        ApplicationDTO application =
                applicationService.updateApplicationStatus(id, status);

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Application status updated successfully",
                        application
                )
        );
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Void>> deleteApplication(
            @PathVariable Integer id) {

        applicationService.deleteApplication(id);

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Application deleted successfully",
                        null
                )
        );
    }
}