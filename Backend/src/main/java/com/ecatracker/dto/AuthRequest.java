package com.college.ecatracker.dto;

import lombok.Data;

@Data
public class AuthRequest {
    private String email;
    private String password;
}
