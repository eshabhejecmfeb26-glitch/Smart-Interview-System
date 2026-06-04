package com.smartinterview.controller;

import com.smartinterview.dto.ApiResponse;
import com.smartinterview.dto.CandidateProfileDTO;
import com.smartinterview.service.CandidateProfileService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/profile")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class CandidateProfileController {

    private final CandidateProfileService candidateProfileService;

    @GetMapping("/user/{userId}")
    public ResponseEntity<ApiResponse<CandidateProfileDTO>> getProfileByUserId(
            @PathVariable Integer userId) {

        CandidateProfileDTO dto = candidateProfileService.getProfileByUserId(userId);

        return ResponseEntity.ok(
                new ApiResponse<>(true, "Operation successful", dto)
        );
    }

    @PostMapping
    public ResponseEntity<ApiResponse<CandidateProfileDTO>> createProfile(
            @RequestBody CandidateProfileDTO profileDTO) {

        CandidateProfileDTO dto = candidateProfileService.createProfile(profileDTO);

        return ResponseEntity.ok(
                new ApiResponse<>(true, "Profile created successfully", dto)
        );
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<CandidateProfileDTO>> updateProfile(
            @PathVariable Integer id,
            @RequestBody CandidateProfileDTO profileDTO) {

        CandidateProfileDTO dto = candidateProfileService.updateProfile(id, profileDTO);

        return ResponseEntity.ok(
                new ApiResponse<>(true, "Profile updated successfully", dto)
        );
    }

    @PostMapping("/{id}/upload-resume")
    public ResponseEntity<ApiResponse<CandidateProfileDTO>> uploadResume(
            @PathVariable Integer id,
            @RequestParam("file") MultipartFile file) {

        CandidateProfileDTO dto = candidateProfileService.uploadResume(id, file);

        return ResponseEntity.ok(
                new ApiResponse<>(true, "Resume uploaded successfully", dto)
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteProfile(@PathVariable Integer id) {

        candidateProfileService.deleteProfile(id);

        return ResponseEntity.ok(
                new ApiResponse<>(true, "Profile deleted successfully", null)
        );
    }
}