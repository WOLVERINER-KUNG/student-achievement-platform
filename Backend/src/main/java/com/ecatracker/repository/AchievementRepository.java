package com.college.ecatracker.repository;

import com.college.ecatracker.entity.Achievement;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface AchievementRepository extends JpaRepository<Achievement, Long> {
    List<Achievement> findByStudentId(String studentId);
    List<Achievement> findByType(Achievement.AchievementType type);
    List<Achievement> findByLevel(Achievement.AchievementLevel level);
}
