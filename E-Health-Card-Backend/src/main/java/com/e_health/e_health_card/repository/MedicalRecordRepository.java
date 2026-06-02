package com.e_health.e_health_card.repository;

import com.e_health.e_health_card.entity.Hospital;
import com.e_health.e_health_card.entity.MedicalRecord;
import com.e_health.e_health_card.entity.Patient;
import com.e_health.e_health_card.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface MedicalRecordRepository extends JpaRepository<MedicalRecord, Long> {
    List<MedicalRecord> findByPatient(Patient patient);
    List<MedicalRecord> findByHospital(Hospital hospital);
}
