package com.quickbite.quickbite.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.quickbite.quickbite.model.Restaurant;
import com.quickbite.quickbite.model.MenuItem;
import com.quickbite.quickbite.model.Category;

import com.quickbite.quickbite.repository.RestaurantRepository;
import com.quickbite.quickbite.repository.MenuItemRepository;
import com.quickbite.quickbite.repository.CategoryRepository;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin
public class AdminController {

    @Autowired
    private RestaurantRepository restaurantRepository;

    @Autowired
    private MenuItemRepository menuItemRepository;

    @Autowired
    private CategoryRepository categoryRepository;

    // -------------------------------------
    // Restaurant Management
    // -------------------------------------

    @PostMapping("/restaurants")
    public Restaurant addRestaurant(@RequestBody Restaurant restaurant){

        // Save restaurant
        Restaurant savedRestaurant = restaurantRepository.save(restaurant);

        // Default categories for every restaurant
        String[] defaultCategories = {
                "Starters",
                "Main Course",
                "Drinks",
                "Desserts",
                "Sides"
        };

        // Create categories linked to the restaurant
        for(String name : defaultCategories){

            Category category = new Category();
            category.setName(name);
            category.setRestaurant(savedRestaurant);

            categoryRepository.save(category);
        }

        return savedRestaurant;
    }

    @PutMapping("/restaurants/{id}")
    public Restaurant updateRestaurant(@PathVariable Long id,
                                       @RequestBody Restaurant restaurant){

        Restaurant existingRestaurant =
                restaurantRepository.findById(id).orElse(null);

        if(existingRestaurant != null){

            existingRestaurant.setName(restaurant.getName());
            existingRestaurant.setAddress(restaurant.getAddress());
            existingRestaurant.setPhone(restaurant.getPhone());
            existingRestaurant.setImageUrl(restaurant.getImageUrl());

            return restaurantRepository.save(existingRestaurant);
        }

        return null;
    }

    @DeleteMapping("/restaurants/{id}")
    public String deleteRestaurant(@PathVariable Long id){

        restaurantRepository.deleteById(id);

        return "Restaurant deleted successfully";
    }

    // -------------------------------------
    // Menu Management
    // -------------------------------------

    @PostMapping("/restaurants/{id}/menu")
    public MenuItem addMenuItem(@PathVariable Long id,
                                @RequestBody MenuItem item){

        Restaurant restaurant =
                restaurantRepository.findById(id).orElse(null);

        if(restaurant != null){
            item.setRestaurant(restaurant);
        }

        return menuItemRepository.save(item);
    }

    @PutMapping("/restaurants/{id}/menu/{itemId}")
    public MenuItem updateMenuItem(@PathVariable Long itemId,
                                   @RequestBody MenuItem item){

        MenuItem existingItem =
                menuItemRepository.findById(itemId).orElse(null);

        if(existingItem != null){

            existingItem.setName(item.getName());
            existingItem.setDescription(item.getDescription());
            existingItem.setPrice(item.getPrice());
            existingItem.setImageUrl(item.getImageUrl());
            existingItem.setCategory(item.getCategory());

            return menuItemRepository.save(existingItem);
        }

        return null;
    }

    @DeleteMapping("/restaurants/{id}/menu/{itemId}")
    public String deleteMenuItem(@PathVariable Long itemId){

        menuItemRepository.deleteById(itemId);

        return "Menu item deleted successfully";
    }

}