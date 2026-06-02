package com.e_health.e_health_card.service;

import com.e_health.e_health_card.entity.PasswordResetToken;
import com.e_health.e_health_card.entity.Patient;
import com.e_health.e_health_card.entity.User;
import com.e_health.e_health_card.repository.PatientRepository;
import com.e_health.e_health_card.repository.TokenRepository;
import com.e_health.e_health_card.repository.UserRepository;
import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ForgotPasswordService {

    private final UserRepository userRepository;
    private final PatientRepository patientRepository;
    private final TokenRepository tokenRepository;
    private final JavaMailSender mailSender;
    private final PasswordEncoder encoder;

    // HOSPITAL
    public void processHospitalForgotPassword(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Hospital email not found"));

        createAndSendToken(email, user.getId(), "HOSPITAL");
    }

    // PATIENT
    public void processPatientForgotPassword(String email) {
        Patient patient = patientRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Patient email not found"));

        createAndSendToken(email, patient.getId(), "PATIENT");
    }

    // CREATE TOKEN & SEND MAIL
    private void createAndSendToken(String email, Long ownerId, String type) {
        String token = UUID.randomUUID().toString();

        PasswordResetToken reset = new PasswordResetToken();
        reset.setToken(token);
        reset.setUserId(ownerId);
        reset.setUserType(type);
        reset.setExpiry(LocalDateTime.now().plusMinutes(30));
        tokenRepository.save(reset);

        String link = "http://localhost:5173/reset-password?token=" + token;

        sendEmail(email,link);
    }

    // RESET PASSWORD
    public void resetPassword(String token, String newPassword) {
        PasswordResetToken resetToken =
                tokenRepository.findByToken(token)
                        .orElseThrow(() -> new RuntimeException("Invalid token"));

        if (resetToken.getExpiry().isBefore(LocalDateTime.now())) {
            throw new RuntimeException("Token expired");
        }

        if (resetToken.getUserType().equals("HOSPITAL")) {
            User user = userRepository.findById(resetToken.getUserId())
                    .orElseThrow();
            user.setPassword(encoder.encode(newPassword));
            userRepository.save(user);
        } else {
            Patient patient = patientRepository.findById(resetToken.getUserId())
                    .orElseThrow();
            patient.setPassword(encoder.encode(newPassword));
            patientRepository.save(patient);
        }

        tokenRepository.delete(resetToken);
    }

    private void sendEmail(String to, String link) {
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true);

            helper.setFrom("ehealthsystem@gmail.com");
            helper.setTo(to);
            helper.setSubject("Password Reset Request");

            String html = """
                        <div style="font-family: Arial, sans-serif; padding: 20px; background-color: #f4f4f4;">
                            <div style="max-width: 600px; margin: auto; background: #ffffff; 
                                        padding: 25px; border-radius: 10px; 
                                        box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
                    
                                <h2 style="color: #2c7be5; text-align: center; margin-bottom: 20px;">
                                    🔐 Password Reset Request
                                </h2>
                    
                                <p style="font-size: 15px; color: #333;">
                                    You recently requested to reset your password.  
                                    Click the button below to reset it:
                                </p>
                    
                                <div style="text-align: center; margin: 30px 0;">
                                    <a href="%s" 
                                       style="background-color: #2c7be5; color: white; padding: 12px 25px; 
                                              text-decoration: none; border-radius: 6px; font-size: 16px;">
                                        Reset Password
                                    </a>
                                </div>
                    
                                <p style="font-size: 14px; color: #555;">
                                    If the button doesn’t work, use the link below:
                                </p>
                    
                                <p style="font-size: 14px; word-break: break-all; background: #f1f1f1; 
                                          padding: 10px; border-radius: 6px;">
                                    %s
                                </p>
                    
                                <p style="margin-top: 25px; font-size: 13px; color: #777;">
                                    This link will expire in <strong>30 minutes</strong>.
                                </p>
                    
                                <p style="margin-top: 20px; font-size: 13px; color: #777;">
                                    If you didn’t request a password reset, please ignore this message.
                                </p>
                    
                                <hr style="margin-top: 30px; border-top: 1px solid #eee;" />
                    
                                <p style="text-align: center; font-size: 12px; color: #aaa;">
                                    © 2025 E-Health System — All rights reserved.
                                </p>
                            </div>
                        </div>
                    """.formatted(link, link);

            helper.setText(html, true); // TRUE → enables HTML

            mailSender.send(message);
        } catch (Exception e) {
            throw new RuntimeException("Failed to send email");
        }
    }

}

