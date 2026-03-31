package com.quickbite.quickbite.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.quickbite.quickbite.model.User;
import com.quickbite.quickbite.repository.UserRepository;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private EmailService emailService;

    public User signup(User user){

        User savedUser = userRepository.save(user);

        emailService.sendEmail(
    savedUser.getEmail(),   // ✅ user email
    "Welcome to Hungry Hut 🎉",
    "Hi " + savedUser.getUsername() + ", your registration is successful!"
);

        return savedUser;
    }

    public User login(String email,String password){

        User user = userRepository.findByEmailAndPassword(email,password);

        if(user != null){
            emailService.sendEmail(
                user.getEmail(),
                "Login Successful 🔐",
                "You logged in successfully."
            );
        }

        return user;
    }
}