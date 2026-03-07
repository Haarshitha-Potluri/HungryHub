package com.quickbite.quickbite.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.quickbite.quickbite.model.User;
import com.quickbite.quickbite.service.UserService;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin
public class UserController {

    @Autowired
    private UserService userService;

    @PostMapping("/signup")
    public User signup(@RequestBody User user){
        return userService.signup(user);
    }

    @PostMapping("/login")
    public Map<String,String> login(@RequestBody User user){

        User dbUser = userService.login(user.getEmail(), user.getPassword());

        Map<String,String> response = new HashMap<>();

        if(dbUser != null){
            response.put("role", dbUser.getRole());
        }else{
            response.put("role","invalid");
        }

        return response;
    }

}