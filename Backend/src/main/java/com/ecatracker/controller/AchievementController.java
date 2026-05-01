package com.college.ecatracker.controller;

import com.college.ecatracker.dto.AchievementDTO;
import com.college.ecatracker.entity.Achievement;
import com.college.ecatracker.service.AchievementService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController @RequestMapping("/api/achievements") @RequiredArgsConstructor
public class AchievementController {
    private final AchievementService service;
    
    @GetMapping
    public List<Achievement> getAll() { return service.getAll(); }
    
    @GetMapping("/student/{studentId}")
    public List<Achievement> getByStudent(@PathVariable String studentId) { return service.getByStudent(studentId); }
    
    @PostMapping
    public Achievement create(@RequestBody AchievementDTO dto) { return service.create(dto); }
    
    @PutMapping("/{id}")
    public Achievement update(@PathVariable Long id, @RequestBody AchievementDTO dto) { return service.update(id, dto); }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) { service.delete(id); return ResponseEntity.ok().build(); }
}
