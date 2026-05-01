package com.college.ecatracker.service;

import com.college.ecatracker.dto.AchievementDTO;
import com.college.ecatracker.dto.LeaderboardEntry;
import com.college.ecatracker.entity.Achievement;
import com.college.ecatracker.repository.AchievementRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.*;
import java.util.stream.Collectors;

@Service @RequiredArgsConstructor
public class AchievementService {
    private final AchievementRepository repository;
    
    public List<Achievement> getAll() { return repository.findAll(); }
    
    public List<Achievement> getByStudent(String studentId) { return repository.findByStudentId(studentId); }
    
    public Achievement create(AchievementDTO dto) {
        Achievement a = Achievement.builder()
                .studentId(dto.getStudentId()).studentName(dto.getStudentName())
                .activityName(dto.getActivityName()).type(dto.getType())
                .level(dto.getLevel()).position(dto.getPosition())
                .date(dto.getDate()).description(dto.getDescription()).build();
        return repository.save(a);
    }
    
    public Achievement update(Long id, AchievementDTO dto) {
        Achievement a = repository.findById(id).orElseThrow(() -> new RuntimeException("Not found"));
        a.setStudentId(dto.getStudentId()); a.setStudentName(dto.getStudentName());
        a.setActivityName(dto.getActivityName()); a.setType(dto.getType());
        a.setLevel(dto.getLevel()); a.setPosition(dto.getPosition());
        a.setDate(dto.getDate()); a.setDescription(dto.getDescription());
        return repository.save(a);
    }
    
    public void delete(Long id) { repository.deleteById(id); }
    
    public List<LeaderboardEntry> getLeaderboard() {
        Map<String, List<Achievement>> grouped = repository.findAll().stream()
                .collect(Collectors.groupingBy(Achievement::getStudentId));
        List<LeaderboardEntry> entries = grouped.entrySet().stream().map(e -> {
            List<Achievement> achs = e.getValue();
            int points = achs.stream().mapToInt(a -> getPoints(a.getPosition())).sum();
            return new LeaderboardEntry(e.getKey(), achs.get(0).getStudentName(), points, achs.size(), 0);
        }).sorted((a, b) -> b.getTotalPoints() - a.getTotalPoints()).collect(Collectors.toList());
        for (int i = 0; i < entries.size(); i++) entries.get(i).setRank(i + 1);
        return entries;
    }
    
    private int getPoints(Achievement.AchievementPosition pos) {
        return switch (pos) { case Winner -> 5; case Runner -> 3; case Participation -> 1; };
    }
}
