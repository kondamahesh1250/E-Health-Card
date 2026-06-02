package com.e_health.e_health_card.dto;

import lombok.Data;

@Data
public class AuthRequest {
    private String email;
    private String password;
}
