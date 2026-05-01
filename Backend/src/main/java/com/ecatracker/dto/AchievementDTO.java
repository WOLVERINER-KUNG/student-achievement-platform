package com.college.ecatracker.dto;

import com.college.ecatracker.entity.Achievement;
import lombok.Data;
import java.time.LocalDate;

@Data
public class AchievementDTO {
    private Long id;
    private String studentId;
    private String studentName;
    private String activityName;
    private Achievement.AchievementType type;
    private Achievement.AchievementLevel level;
    private Achievement.AchievementPosition position;
    private LocalDate date;
    private String description;
    private String certificateUrl;
}
