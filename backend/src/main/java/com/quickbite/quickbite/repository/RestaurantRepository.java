package com.quickbite.quickbite.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.quickbite.quickbite.model.Restaurant;

public interface RestaurantRepository extends JpaRepository<Restaurant, Long> {

}