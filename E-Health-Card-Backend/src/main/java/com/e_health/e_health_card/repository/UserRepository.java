package com.e_health.e_health_card.repository;

import com.e_health.e_health_card.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
//    Optional<User> findByResetToken(String resetToken);
}
