package com.college.ecatracker.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Entity
@Table(name = "achievements")
@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class Achievement {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String studentId;
    
    @Column(nullable = false)
    private String studentName;
    
    @Column(nullable = false)
    private String activityName;
    
    @Enumerated(EnumType.STRING)
    private AchievementType type;
    
    @Enumerated(EnumType.STRING)
    private AchievementLevel level;
    
    @Enumerated(EnumType.STRING)
    private AchievementPosition position;
    
    private LocalDate date;
    private String description;
    private String certificateUrl;
    
    public enum AchievementType { Sports, Cultural, Technical, Other }
    public enum AchievementLevel { College, State, National }
    public enum AchievementPosition { Winner, Runner, Participation }
}
