package com.quickbite.quickbite.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.quickbite.quickbite.model.User;
import com.quickbite.quickbite.repository.UserRepository;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    public User signup(User user){
        return userRepository.save(user);
    }

    public User login(String email,String password){

    return userRepository.findByEmailAndPassword(email,password);

}

}