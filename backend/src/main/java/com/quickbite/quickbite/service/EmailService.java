package com.quickbite.quickbite.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    public void sendEmail(String to, String subject, String body) {

    System.out.println("Sending email to: " + to);
    
    SimpleMailMessage message = new SimpleMailMessage();

    message.setFrom("potlurihaarshitha@gmail.com"); // sender
    message.setTo(to); // ✅ dynamic receiver
    message.setSubject(subject);
    message.setText(body);

    mailSender.send(message);
}
}