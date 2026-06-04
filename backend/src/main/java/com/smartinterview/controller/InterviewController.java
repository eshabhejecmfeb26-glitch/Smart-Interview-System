package com.smartinterview.controller;

import com.smartinterview.dto.ApiResponse;
import com.smartinterview.dto.InterviewDTO;
import com.smartinterview.entity.Interview;
import com.smartinterview.service.InterviewService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/interviews")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class InterviewController {

    private final InterviewService interviewService;

    @GetMapping
    @PreAuthorize("hasRole('HR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<List<InterviewDTO>>> getAllInterviews() {
        List<InterviewDTO> interviews = interviewService.getAllInterviews();
        return ResponseEntity.ok(ApiResponse.success(interviews));
    }

    @GetMapping("/interviewer/{interviewerId}")
    @PreAuthorize("hasRole('INTERVIEWER') or hasRole('HR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<List<InterviewDTO>>> getInterviewsByInterviewerId(@PathVariable Integer interviewerId) {
        List<InterviewDTO> interviews = interviewService.getInterviewsByInterviewerId(interviewerId);
        return ResponseEntity.ok(ApiResponse.success(interviews));
    }

    @GetMapping("/application/{applicationId}")
    @PreAuthorize("hasRole('HR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<List<InterviewDTO>>> getInterviewsByApplicationId(@PathVariable Integer applicationId) {
        List<InterviewDTO> interviews = interviewService.getInterviewsByApplicationId(applicationId);
        return ResponseEntity.ok(ApiResponse.success(interviews));
    }

    @GetMapping("/status/{status}")
    @PreAuthorize("hasRole('HR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<List<InterviewDTO>>> getInterviewsByStatus(@PathVariable Interview.InterviewStatus status) {
        List<InterviewDTO> interviews = interviewService.getInterviewsByStatus(status);
        return ResponseEntity.ok(ApiResponse.success(interviews));
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasRole('INTERVIEWER') or hasRole('HR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<InterviewDTO>> getInterviewById(@PathVariable Integer id) {
        InterviewDTO interview = interviewService.getInterviewById(id);
        return ResponseEntity.ok(ApiResponse.success(interview));
    }

    @PostMapping
    @PreAuthorize("hasRole('HR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<InterviewDTO>> createInterview(@RequestBody InterviewDTO interviewDTO) {
        InterviewDTO interview = interviewService.createInterview(interviewDTO);
        return ResponseEntity.ok(ApiResponse.success("Interview scheduled successfully", interview));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('HR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<InterviewDTO>> updateInterview(@PathVariable Integer id, @RequestBody InterviewDTO interviewDTO) {
        InterviewDTO interview = interviewService.updateInterview(id, interviewDTO);
        return ResponseEntity.ok(ApiResponse.success("Interview updated successfully", interview));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Void>> deleteInterview(@PathVariable Integer id) {
        interviewService.deleteInterview(id);
        return ResponseEntity.ok(ApiResponse.success("Interview deleted successfully", null));
    }
}
