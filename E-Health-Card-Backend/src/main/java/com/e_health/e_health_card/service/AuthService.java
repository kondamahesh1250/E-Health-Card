package com.e_health.e_health_card.service;

import com.e_health.e_health_card.dto.AuthRequest;
import com.e_health.e_health_card.dto.AuthResponse;
import com.e_health.e_health_card.dto.RegisterRequest;
import com.e_health.e_health_card.dto.UserResponse;
import com.e_health.e_health_card.entity.Patient;
import com.e_health.e_health_card.entity.Role;
import com.e_health.e_health_card.entity.User;
import com.e_health.e_health_card.repository.PatientRepository;
import com.e_health.e_health_card.repository.UserRepository;
import com.e_health.e_health_card.util.JwtUtil;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
    private final UserRepository userRepository;
    private final JwtUtil jwtUtil;
    private final BCryptPasswordEncoder passwordEncoder;
    private final PatientRepository patientRepository;

    public AuthService(UserRepository userRepository, JwtUtil jwtUtil, BCryptPasswordEncoder passwordEncoder, PatientRepository patientRepository) {
        this.userRepository = userRepository;
        this.jwtUtil = jwtUtil;
        this.passwordEncoder = passwordEncoder;
        this.patientRepository = patientRepository;
    }

    public AuthResponse register(RegisterRequest req) {
        if (userRepository.findByEmail(req.getEmail()).isPresent()) {
            throw new RuntimeException("Email already taken");
        }
        User user = new User();
        user.setEmail(req.getEmail());
        user.setPassword(passwordEncoder.encode(req.getPassword()));
//        String roleStr = req.getRole().toString().toUpperCase();
//        Role role = Role.valueOf(roleStr);
        user.setRole(Role.ROLE_HOSPITAL);
        userRepository.save(user);
//        String token = jwtUtil.generateToken(user.getEmail());
        return new AuthResponse("token", "Registration successful");
    }

    public AuthResponse login(AuthRequest req) {
        User user = userRepository.findByEmail(req.getEmail()).orElseThrow(() -> new RuntimeException("Invalid credentials"));
        if (!passwordEncoder.matches(req.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid credentials");
        }
        return new AuthResponse(jwtUtil.generateToken(user.getEmail()), "Login successful");
    }

    public UserResponse getHospitalOrAdmin(HttpServletRequest request) {
        String token = extractToken(request);
        String email = jwtUtil.getSubject(token);

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Hospital not found"));

        return new UserResponse(
                user.getId(),
                user.getEmail(),
                user.getRole(),
                user.isProfileCompleted()
        );
    }

    public UserResponse getPatient(HttpServletRequest request) {
        String token = extractToken(request);
        String email = jwtUtil.getSubject(token);

        Patient user = patientRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Patient not found"));

        return new UserResponse(
                user.getId(),
                user.getEmail(),
                user.getRole(),
                user.isProfileCompleted()
        );
    }

    private String extractToken(HttpServletRequest request) {
        String header = request.getHeader("Authorization"); // "Bearer token"
        if (header == null || !header.startsWith("Bearer "))
            throw new RuntimeException("Missing token");
        return header.substring(7);
    }


}
