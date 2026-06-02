package com.e_health.e_health_card.dto;

import com.e_health.e_health_card.entity.Role;
import com.e_health.e_health_card.entity.User;
import lombok.Data;

@Data
public class RegisterRequest {
    private String email;
    private String password;
//    private Role role;
}
