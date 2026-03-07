package com.quickbite.quickbite.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

import com.quickbite.quickbite.model.Category;
import com.quickbite.quickbite.model.Restaurant;
import com.quickbite.quickbite.repository.CategoryRepository;
import com.quickbite.quickbite.repository.RestaurantRepository;

@RestController
@RequestMapping("/api/categories")
@CrossOrigin
public class CategoryController {

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private RestaurantRepository restaurantRepository;


    // Get categories of a restaurant
    @GetMapping("/restaurant/{restaurantId}")
    public List<Category> getCategories(@PathVariable Long restaurantId){

        return categoryRepository.findByRestaurant_Id(restaurantId);
    }


    // Add category
    @PostMapping("/restaurant/{restaurantId}")
    public Category addCategory(@PathVariable Long restaurantId, @RequestBody Category category){

        Restaurant restaurant = restaurantRepository.findById(restaurantId).orElse(null);

        category.setRestaurant(restaurant);

        return categoryRepository.save(category);
    }


    // Delete category
    @DeleteMapping("/{id}")
    public String deleteCategory(@PathVariable Long id){

        categoryRepository.deleteById(id);

        return "Category deleted successfully";
    }
}