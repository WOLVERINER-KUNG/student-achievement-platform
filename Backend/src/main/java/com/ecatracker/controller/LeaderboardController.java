package com.college.ecatracker.controller;

import com.college.ecatracker.dto.LeaderboardEntry;
import com.college.ecatracker.service.AchievementService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController @RequestMapping("/api/leaderboard") @RequiredArgsConstructor
public class LeaderboardController {
    private final AchievementService service;
    
    @GetMapping
    public List<LeaderboardEntry> getLeaderboard() { return service.getLeaderboard(); }
}
