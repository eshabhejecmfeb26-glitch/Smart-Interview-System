package com.smartinterview.dto;

import com.smartinterview.entity.Job;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class JobDTO {
    private Integer jobId;
    private String title;
    private String description;
    private String salary;
    private String location;
    private String experienceRequired;
    private Job.JobStatus status;
    private Integer createdBy;
    private String creatorName;
    private LocalDateTime createdAt;
}
