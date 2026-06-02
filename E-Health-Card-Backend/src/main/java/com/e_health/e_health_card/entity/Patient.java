package com.e_health.e_health_card.entity;

import jakarta.persistence.*;
import lombok.Data;

import java.util.ArrayList;
import java.util.List;

@Entity
@Data
public class Patient {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true)
    private String healthId;

    @Column(unique = true, nullable = false)
    private String email;

    @Column(nullable = false)
    private String password;

    private String fullName;
    private Integer age;
    private String gender;
    private String bloodGroup;
    private String addressDetails;
    private String allergies;
    private String existingDiseases;

    @Enumerated(EnumType.STRING)
    private Role role = Role.valueOf("ROLE_PATIENT");

    private boolean isProfileCompleted = true;

    private String photoPath;   // patient photo

//    private String aadharPath;

    // multiple Aadhaar or document paths
    @ElementCollection
    @CollectionTable(name = "patient_documents", joinColumns = @JoinColumn(name = "patient_id"))
    @Column(name = "document_path")
    private List<String> documentPaths = new ArrayList<>();

    @ManyToOne
    @JoinColumn(name = "hospital_id")
    private Hospital hospital;
}
