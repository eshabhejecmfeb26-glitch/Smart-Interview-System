package com.smartinterview.dto;

import com.smartinterview.entity.Interview;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class InterviewDTO {
    private Integer interviewId;
    private Integer applicationId;
    private Integer interviewerId;
    private String interviewerName;
    private String candidateName;
    private String jobTitle;
    private LocalDate interviewDate;
    private LocalTime interviewTime;
    private String meetingLink;
    private Interview.InterviewStatus status;
}
