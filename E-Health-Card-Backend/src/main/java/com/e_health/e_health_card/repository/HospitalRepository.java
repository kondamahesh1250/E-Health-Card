package com.e_health.e_health_card.repository;

import com.e_health.e_health_card.entity.Hospital;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface HospitalRepository extends JpaRepository<Hospital, Long> {
    Optional<Hospital> findByUserId(Long userId);
    List<Hospital> findByVerifiedTrue();
}
