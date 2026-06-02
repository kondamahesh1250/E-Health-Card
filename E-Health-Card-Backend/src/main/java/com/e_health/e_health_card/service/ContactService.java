package com.e_health.e_health_card.service;

import com.e_health.e_health_card.entity.ContactMessage;
import com.e_health.e_health_card.repository.ContactMessageRepository;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ContactService {

    private final ContactMessageRepository repository;
    private final JavaMailSender mailSender;

    public String saveMessage(String name, String email, String message) {

        // Save to DB
        ContactMessage msg = new ContactMessage();
        msg.setName(name);
        msg.setEmail(email);
        msg.setMessage(message);
        repository.save(msg);

        // Send Email Notification to Admin
//        sendEmail(name, email, message);
        notifyAdmin(name, email, message);
        notifyUser(email);

        return "Message Sent Successfully!";
    }

    private void notifyAdmin(String name, String email, String message) {
        try {
            MimeMessage mimeMessage = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(mimeMessage, true);

            helper.setTo("konda.mahesh1250@gmail.com");
            helper.setSubject("New Contact Form Message");

            String html = """
                    <div style="font-family: Arial, sans-serif; padding: 20px; background-color: #f7f7f7;">
                        <div style="max-width: 600px; margin: auto; background: #fff; padding: 20px; border-radius: 8px;
                                    box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
                    
                            <h2 style="color: #2a4d69; margin-bottom: 10px;">📩 New Contact Form Message</h2>
                    
                            <p style="font-size: 15px;">
                                <strong>Name:</strong> %s
                            </p>
                            <p style="font-size: 15px;">
                                <strong>Email:</strong> %s
                            </p>
                    
                            <h3 style="margin-top: 20px; color: #4b86b4;">Message:</h3>
                            <p style="font-size: 15px; background: #f1f1f1; padding: 15px; border-radius: 6px;">
                                %s
                            </p>
                    
                            <p style="margin-top: 30px; font-size: 12px; color: #555;">
                                 This is an automated notification from the Contact Form.
                            </p>
                        </div>
                    </div>
                    """.formatted(name, email, message);

            helper.setText(html, true);

            mailSender.send(mimeMessage);
        } catch (MessagingException e) {
            throw new RuntimeException(e);
        }
    }

    private void notifyUser(String email) {
        try {
            MimeMessage mimeMessage = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(mimeMessage, true);

            helper.setTo(email);
            helper.setSubject("We received your message!");

            String html = """
                    <div style="font-family: Arial, sans-serif; padding: 20px; background-color: #f5f7fa;">
                        <div style="max-width: 600px; margin: auto; background: #ffffff; padding: 25px; border-radius: 10px;
                                    box-shadow: 0px 4px 12px rgba(0,0,0,0.1);">
                    
                            <h2 style="color: #4CAF50; text-align: center;">Thank You for Contacting Us!</h2>
                    
                            <p style="font-size: 15px; color: #333; margin-top: 20px;">
                                We have received your message and our support team will get back to you
                                within <strong>24 hours</strong>.
                            </p>
                    
                            <div style="margin-top: 25px; padding: 15px; background: #e8f5e9; border-left: 5px solid #4CAF50;
                                        border-radius: 5px; font-size: 14px;">
                                This is a confirmation that your request has been successfully submitted.
                            </div>
                    
                            <p style="margin-top: 30px; font-size: 14px; color: #555;">
                                Regards,<br>
                                <strong>Your Support Team</strong>
                            </p>
                    
                            <hr style="margin-top: 30px; border-top: 1px solid #eee;" />
                    
                            <p style="text-align: center; font-size: 12px; color: #999;">
                                Please do not reply to this email. It was generated automatically.
                            </p>
                        </div>
                    </div>
                    """;
            helper.setText(html, true);
            mailSender.send(mimeMessage);
        } catch (MessagingException e) {
            throw new RuntimeException(e);
        }
    }

    public List<ContactMessage> getAllMessages() {
        return repository.findAll();
    }

    public String deleteMessage(Long id) {
        repository.deleteById(id);
        return "Message Deleted Successfully!";
    }

}
