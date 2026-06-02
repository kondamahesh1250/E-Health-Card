package com.e_health.e_health_card.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Hospital {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "user_id", unique = true)
    private User user;

    private String fullName;
    private String phoneNumber;
    private String address;
    private String licenseNumber;
    private boolean verified = false;
//    private String specialization;
//    private String experience;
//    private String qualification;
}
