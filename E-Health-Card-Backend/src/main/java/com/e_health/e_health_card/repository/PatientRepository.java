package com.e_health.e_health_card.repository;

import com.e_health.e_health_card.entity.Patient;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface PatientRepository extends JpaRepository<Patient, Long> {
    Optional<Patient> findByHealthId(String healthId);
//    Optional<Patient> findByUserId(Long userId);
    Optional<Patient> findByEmail(String email);
}
