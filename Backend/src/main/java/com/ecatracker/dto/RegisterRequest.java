package com.college.ecatracker.dto;

import com.college.ecatracker.entity.User;
import lombok.Data;

@Data
public class RegisterRequest {
    private String name;
    private String email;
    private String password;
    private User.Role role;
    private String studentId;
    private String department;
}
