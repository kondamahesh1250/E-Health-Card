package com.e_health.e_health_card.controller;

import com.e_health.e_health_card.entity.ContactMessage;
import com.e_health.e_health_card.service.ContactService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/contact")
@RequiredArgsConstructor
public class ContactController {

    private final ContactService service;

    @PostMapping("/send")
    public String sendMessage(@RequestBody Map<String, String> body) {
        String name = body.get("name");
        String email = body.get("email");
        String message = body.get("message");

        return service.saveMessage(name, email, message);
    }

    @GetMapping("/all")
    public List<ContactMessage> getAllMessages() {
        return service.getAllMessages();
    }

    @DeleteMapping("/delete/{id}")
    public String deleteMessage(@PathVariable Long id) {
        return service.deleteMessage(id);
    }

}
