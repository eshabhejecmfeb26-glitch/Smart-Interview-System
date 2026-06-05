package com.smartinterview.service;

import com.smartinterview.repository.ApplicationRepository;
import com.smartinterview.repository.InterviewRepository;
import org.springframework.transaction.annotation.Transactional;
import com.smartinterview.dto.CandidateProfileDTO;
import com.smartinterview.entity.CandidateProfile;
import com.smartinterview.entity.User;
import com.smartinterview.repository.CandidateProfileRepository;
import com.smartinterview.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;

@Service
@RequiredArgsConstructor
public class CandidateProfileService {

	private final CandidateProfileRepository profileRepository;
	private final UserRepository userRepository;
	private final ApplicationRepository applicationRepository;
	private final InterviewRepository interviewRepository;
    private static final String UPLOAD_DIR = "uploads/resumes/";
    private static final long MAX_FILE_SIZE = 5 * 1024 * 1024;

    public CandidateProfileDTO getProfileByUserId(Integer userId) {
        CandidateProfile profile = profileRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Profile not found"));

        return convertToDTO(profile);
    }

    public CandidateProfileDTO createProfile(CandidateProfileDTO profileDTO) {
        if (profileRepository.existsByUserId(profileDTO.getUserId())) {
            throw new RuntimeException("Profile already exists for this user");
        }

        userRepository.findById(profileDTO.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        CandidateProfile profile = new CandidateProfile();
        profile.setUserId(profileDTO.getUserId());
        profile.setQualification(profileDTO.getQualification());
        profile.setExperience(profileDTO.getExperience());
        profile.setSkills(profileDTO.getSkills());
        profile.setAddress(profileDTO.getAddress());

        CandidateProfile savedProfile = profileRepository.save(profile);

        return convertToDTO(savedProfile);
    }

    public CandidateProfileDTO updateProfile(Integer candidateId, CandidateProfileDTO profileDTO) {
        CandidateProfile profile = profileRepository.findById(candidateId)
                .orElseThrow(() -> new RuntimeException("Profile not found"));

        profile.setQualification(profileDTO.getQualification());
        profile.setExperience(profileDTO.getExperience());
        profile.setSkills(profileDTO.getSkills());
        profile.setAddress(profileDTO.getAddress());

        CandidateProfile updatedProfile = profileRepository.save(profile);

        return convertToDTO(updatedProfile);
    }

    public CandidateProfileDTO uploadResume(Integer candidateId, MultipartFile file) {
        CandidateProfile profile = profileRepository.findById(candidateId)
                .orElseThrow(() -> new RuntimeException("Profile not found"));

        if (file == null || file.isEmpty()) {
            throw new RuntimeException("File is empty");
        }

        if (file.getSize() > MAX_FILE_SIZE) {
            throw new RuntimeException("File size exceeds 5MB limit");
        }

        String originalFileName = file.getOriginalFilename();

        if (originalFileName == null || originalFileName.trim().isEmpty()) {
            throw new RuntimeException("Invalid file name");
        }

        String lowerFileName = originalFileName.toLowerCase();

        if (!lowerFileName.endsWith(".pdf") && !lowerFileName.endsWith(".docx")) {
            throw new RuntimeException("Only PDF and DOCX files are allowed");
        }

        try {
            Path uploadPath = Paths.get(UPLOAD_DIR);

            if (!Files.exists(uploadPath)) {
                Files.createDirectories(uploadPath);
            }

            String safeFileName = originalFileName.replaceAll("[^a-zA-Z0-9._-]", "_");
            String newFileName = candidateId + "_" + System.currentTimeMillis() + "_" + safeFileName;

            Path filePath = uploadPath.resolve(newFileName);

            Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

            profile.setResumePath(filePath.toString());

            CandidateProfile savedProfile = profileRepository.save(profile);

            return convertToDTO(savedProfile);

        } catch (IOException e) {
            throw new RuntimeException("Failed to upload file", e);
        }
    }

    @Transactional
    public void deleteProfile(Integer candidateId) {

        if (!profileRepository.existsById(candidateId)) {
            throw new RuntimeException("Profile not found");
        }

        interviewRepository.deleteByCandidateId(candidateId);

        applicationRepository.deleteByCandidateId(candidateId);

        profileRepository.deleteById(candidateId);
    }

    private CandidateProfileDTO convertToDTO(CandidateProfile profile) {
        CandidateProfileDTO dto = new CandidateProfileDTO();

        dto.setCandidateId(profile.getCandidateId());
        dto.setUserId(profile.getUserId());
        dto.setQualification(profile.getQualification());
        dto.setExperience(profile.getExperience());
        dto.setSkills(profile.getSkills());
        dto.setResumePath(profile.getResumePath());
        dto.setAddress(profile.getAddress());

        User user = userRepository.findById(profile.getUserId()).orElse(null);

        if (user != null) {
            dto.setFullName(user.getFullName());
            dto.setEmail(user.getEmail());
        }

        return dto;
    }
}