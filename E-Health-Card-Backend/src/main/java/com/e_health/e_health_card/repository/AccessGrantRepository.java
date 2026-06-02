package com.e_health.e_health_card.repository;

import com.e_health.e_health_card.entity.AccessGrant;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface AccessGrantRepository extends JpaRepository<AccessGrant, Long> {
    Optional<AccessGrant> findByPatientIdAndHospitalId(Long patientId, Long hospitalId);
    List<AccessGrant> findByPatientId(Long patientId);
}

