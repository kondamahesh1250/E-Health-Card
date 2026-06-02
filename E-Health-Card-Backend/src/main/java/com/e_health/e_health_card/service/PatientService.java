package com.e_health.e_health_card.service;

import com.e_health.e_health_card.entity.Patient;
import com.e_health.e_health_card.entity.User;
import com.e_health.e_health_card.repository.PatientRepository;
import com.e_health.e_health_card.util.JwtUtil;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.io.UnsupportedEncodingException;
import java.util.HashMap;
import java.util.Map;
import java.util.Random;

@Service
public class PatientService {

    private final PatientRepository patientRepository;
    private final JavaMailSender mailSender;
    private final JwtUtil jwtUtil;

    public PatientService(PatientRepository patientRepository, JavaMailSender mailSender, JwtUtil jwtUtil) {
        this.patientRepository = patientRepository;
        this.mailSender = mailSender;
        this.jwtUtil = jwtUtil;
    }

    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    public Map<String, Object> login(String email, String password) throws Exception {
        Patient patient = patientRepository.findByEmail(email)
                .orElseThrow(() -> new Exception("Patient not found"));

        if (passwordEncoder.matches(password, patient.getPassword())) {
            // Generate JWT token
            String token = jwtUtil.generateToken(patient.getEmail());
            Map<String, Object> response = new HashMap<>();
            response.put("token", token);
            response.put("patient", patient);
            return response;
        } else {
            throw new Exception("Invalid password");
        }
    }

    public Patient createPatient(Patient patient) throws Exception {
        // Generate unique Health ID
        String healthId = "H" + System.currentTimeMillis();
        patient.setHealthId(healthId);

        // Check if email exists
        if (patientRepository.findByEmail(patient.getEmail()).isPresent()) {
            throw new Exception("Email already exists");
        }

        // Generate random password
        String randomPassword = generateRandomPassword(8);
        patient.setPassword(new BCryptPasswordEncoder().encode(randomPassword));

        Patient saved = patientRepository.save(patient);

        // Send email to patient
        try {
            sendHtmlEmail(patient.getEmail(), randomPassword);
        } catch (Exception ex) {
            System.out.println("Mail send failed: " + ex.getMessage());
        }
        return saved;
    }

    private String generateRandomPassword(int length) {
        String chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$!";
        StringBuilder sb = new StringBuilder();
        Random rnd = new Random();
        for (int i = 0; i < length; i++) {
            sb.append(chars.charAt(rnd.nextInt(chars.length())));
        }
        return sb.toString();
    }

//    private void sendEmail(String toEmail, String password) {
//        SimpleMailMessage message = new SimpleMailMessage();
//        message.setTo(toEmail);
//        message.setSubject("Your Patient Account Credentials");
//        message.setText("Your account has been created.\nEmail: " + toEmail + "\nPassword: " + password);
//        mailSender.send(message);
//    }

    public Patient getProfile(String email) {
        Patient patient = patientRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Patient not found"));

        return patient;
    }

    private void sendHtmlEmail(String toEmail, String password) {
        try {
            MimeMessage mimeMessage = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(mimeMessage, MimeMessageHelper.MULTIPART_MODE_MIXED_RELATED, "UTF-8");

            String subject = "Your Patient Account Credentials - E-Health Card";
            String html = """
                                        <!doctype html>
                                        <html lang="en">
                                        <head>
                                          <meta charset="utf-8">
                                          <meta name="viewport" content="width=device-width,initial-scale=1">
                                          <title>Account Credentials</title>
                                        </head>
                                        <body style="font-family: Arial, sans-serif; background:#f5f7fb; margin:0; padding:20px;">
                                          <table width="100%%" cellpadding="0" cellspacing="0" style="max-width:600px; margin:0 auto; background:#ffffff; border-radius:8px; overflow:hidden; box-shadow:0 4px 18px rgba(0,0,0,0.08);">
                                            <tr style="background:#0A3D62; color:#ffffff;">
                                              <td style="padding:18px 24px;">
                                                <h1 style="margin:0; font-size:20px;">E-Health Card</h1>
                                                <div style="font-size:13px; opacity:0.9;">Secure • Reliable • Real-Time Healthcare</div>
                                              </td>
                                            </tr>
                    
                                            <tr>
                                              <td style="padding:22px 24px; color:#333;">
                                                <h2 style="margin-top:0; color:#1976d2;">Welcome to E-Health Card</h2>
                                                <p style="line-height:1.6; margin:12px 0;">
                                                  Your patient account has been created successfully. Use the credentials below to log in to your account.
                                                </p>
                    
                                                <table cellpadding="8" cellspacing="0" style="width:100%%; margin:14px 0; border:1px solid #eee; border-radius:6px;">
                                                  <tr>
                                                    <td style="width:35%%; font-weight:600; background:#fafafa;">Email</td>
                                                    <td style="width:65%%;">%s</td>
                                                  </tr>
                                                  <tr>
                                                    <td style="font-weight:600; background:#fafafa;">Password</td>
                                                    <td style="font-family: monospace;">%s</td>
                                                  </tr>
                                                </table>
                    
                                                <div style="text-align:center; margin-top:18px;">
                                                  <a href="https://your-app-url.example/login" style="display:inline-block; background:#1976d2; color:#fff; padding:10px 18px; border-radius:6px; text-decoration:none; font-weight:600;">
                                                    Login to your account
                                                  </a>
                                                </div>
                    
                                                <p style="font-size:13px; color:#666; margin-top:18px;">
                                                  If you did not request this account, please ignore this email or contact support.
                                                </p>
                                              </td>
                                            </tr>
                    
                                            <tr>
                                              <td style="padding:14px 24px; background:#f1f5f9; text-align:center; font-size:13px; color:#666;">
                                                © %d E-Health Card. All rights reserved.
                                              </td>
                                            </tr>
                                          </table>
                                        </body>
                                        </html>
                    """.formatted(toEmail, password, java.time.Year.now().getValue());

            helper.setTo(toEmail);
            helper.setSubject(subject);
            helper.setText(html, true); // true = isHtml
            helper.setFrom("support@ehealthcard.com", "E-Health Card"); // optional

            mailSender.send(mimeMessage);
        } catch (MessagingException ex) {
            // handle exception (log, rethrow, etc.)
            ex.printStackTrace();
        } catch (UnsupportedEncodingException e) {
            throw new RuntimeException(e);
        }
    }
}
