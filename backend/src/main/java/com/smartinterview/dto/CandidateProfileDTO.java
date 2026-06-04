package com.smartinterview.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CandidateProfileDTO {
    private Integer candidateId;
    private Integer userId;
    private String qualification;
    private String experience;
    private String skills;
    private String resumePath;
    private String address;
    private String fullName;
    private String email;
}