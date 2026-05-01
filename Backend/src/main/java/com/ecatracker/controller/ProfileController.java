package com.college.ecatracker.controller;

import com.college.ecatracker.entity.User;
import com.college.ecatracker.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController @RequestMapping("/api/profile") @RequiredArgsConstructor
public class ProfileController {
    private final UserRepository userRepository;
    
    @GetMapping
    public User getProfile(@AuthenticationPrincipal User user) { return user; }
    
    @PutMapping
    public ResponseEntity<User> updateProfile(@AuthenticationPrincipal User currentUser, @RequestBody User updates) {
        currentUser.setName(updates.getName());
        currentUser.setDepartment(updates.getDepartment());
        currentUser.setYear(updates.getYear());
        currentUser.setPhone(updates.getPhone());
        return ResponseEntity.ok(userRepository.save(currentUser));
    }
}
