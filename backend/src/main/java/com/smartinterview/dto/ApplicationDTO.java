package com.smartinterview.dto;

import com.smartinterview.entity.Application;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ApplicationDTO {
    private Integer applicationId;
    private Integer candidateId;
    private Integer jobId;
    private String candidateName;
    private String jobTitle;
    private LocalDateTime applicationDate;
    private Application.ApplicationStatus status;
}
