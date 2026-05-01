package com.college.ecatracker.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data @AllArgsConstructor
public class LeaderboardEntry {
    private String studentId;
    private String studentName;
    private int totalPoints;
    private int achievements;
    private int rank;
}
