package com.e_health.e_health_card.dto;

import com.e_health.e_health_card.entity.Role;
import lombok.*;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class UserResponse {
    private Long id;
    private String email;
    private Role role;
    private boolean profileCompleted;
}

