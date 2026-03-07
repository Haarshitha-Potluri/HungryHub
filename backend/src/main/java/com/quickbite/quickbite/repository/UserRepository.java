package com.quickbite.quickbite.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.quickbite.quickbite.model.User;

public interface UserRepository extends JpaRepository<User, Long> {

    User findByEmailAndPassword(String email,String password);

}