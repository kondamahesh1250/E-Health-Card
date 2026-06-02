package com.e_health.e_health_card.controller;

import com.e_health.e_health_card.dto.AuthRequest;
import com.e_health.e_health_card.dto.AuthResponse;
import com.e_health.e_health_card.dto.RegisterRequest;
import com.e_health.e_health_card.dto.UserResponse;
import com.e_health.e_health_card.service.AuthService;
import com.e_health.e_health_card.service.ForgotPasswordService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final AuthService authService;
    private final ForgotPasswordService forgotPasswordService;

    public AuthController(AuthService authService, ForgotPasswordService forgotPasswordService) {
        this.authService = authService;
        this.forgotPasswordService = forgotPasswordService;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest req) {
        return ResponseEntity.ok(authService.register(req));
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody AuthRequest req) {
        return ResponseEntity.ok(authService.login(req));
    }

    @GetMapping("/user/profile")
    public UserResponse getHospitalOrAdmin(HttpServletRequest request) {
        return authService.getHospitalOrAdmin(request);
    }

    @GetMapping("/patient/profile")
    public UserResponse getPatientProfile(HttpServletRequest request) {
        return authService.getPatient(request);
    }

    // HOSPITAL FORGOT PASSWORD
    @PostMapping("/forgot/hospital")
    public ResponseEntity<String> hospitalForgotPassword(@RequestParam String email) {
        forgotPasswordService.processHospitalForgotPassword(email);
        return ResponseEntity.ok("Reset link sent to hospital email");
    }

    // PATIENT FORGOT PASSWORD
    @PostMapping("/forgot/patient")
    public ResponseEntity<String> patientForgotPassword(@RequestParam String email) {
        forgotPasswordService.processPatientForgotPassword(email);
        return ResponseEntity.ok("Reset link sent to patient email");
    }

    // COMMON RESET PASSWORD
    @PostMapping("/reset-password")
    public ResponseEntity<String> resetPassword(
            @RequestParam String token,
            @RequestParam String newPassword
    ) {
        forgotPasswordService.resetPassword(token, newPassword);
        return ResponseEntity.ok("Password reset successful");
    }
}
