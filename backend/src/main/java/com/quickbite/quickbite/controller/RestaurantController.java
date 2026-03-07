package com.quickbite.quickbite.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

import com.quickbite.quickbite.model.Restaurant;
import com.quickbite.quickbite.dto.CategoryMenuDTO;
import com.quickbite.quickbite.model.MenuItem;
import com.quickbite.quickbite.repository.MenuItemRepository;
import com.quickbite.quickbite.repository.RestaurantRepository;
import com.quickbite.quickbite.service.RestaurantService;

import java.util.ArrayList;
import com.quickbite.quickbite.dto.CategoryMenuDTO;
import com.quickbite.quickbite.model.Category;
import com.quickbite.quickbite.repository.CategoryRepository;

@RestController
@RequestMapping("/api/restaurants")
@CrossOrigin
public class RestaurantController {

    @Autowired
    private RestaurantService restaurantService;

    @Autowired
    private MenuItemRepository menuItemRepository;

    @Autowired
    private RestaurantRepository restaurantRepository;

    @Autowired
private CategoryRepository categoryRepository;

    @GetMapping
    public List<Restaurant> getRestaurants(){
        return restaurantService.getAllRestaurants();
    }

    @PostMapping
    public Restaurant addRestaurant(@RequestBody Restaurant restaurant){
        return restaurantService.addRestaurant(restaurant);
    }

@GetMapping("/{id}/menu")
public List<MenuItem> getMenu(@PathVariable Long id){
    return menuItemRepository.findByRestaurant_Id(id);
}

@PostMapping("/{id}/menu")
public MenuItem addMenuItem(@PathVariable Long id, @RequestBody MenuItem item){

    Restaurant restaurant = restaurantRepository.findById(id).orElse(null);

    item.setRestaurant(restaurant);

    return menuItemRepository.save(item);
}

@PutMapping("/{id}")
public Restaurant updateRestaurant(@PathVariable Long id, @RequestBody Restaurant restaurant){

    Restaurant existingRestaurant = restaurantRepository.findById(id).orElse(null);

    if(existingRestaurant != null){

        existingRestaurant.setName(restaurant.getName());
        existingRestaurant.setAddress(restaurant.getAddress());
        existingRestaurant.setPhone(restaurant.getPhone());
        existingRestaurant.setImageUrl(restaurant.getImageUrl());

        return restaurantRepository.save(existingRestaurant);
    }

    return null;
}

@DeleteMapping("/{id}")
public String deleteRestaurant(@PathVariable Long id){

    restaurantRepository.deleteById(id);

    return "Restaurant deleted successfully";
}

@GetMapping("/{id}/menu-by-category")
public List<CategoryMenuDTO> getMenuByCategory(@PathVariable Long id){

    List<Category> categories = categoryRepository.findByRestaurant_Id(id);

    List<CategoryMenuDTO> response = new ArrayList<>();

    for(Category category : categories){

        List<MenuItem> items = menuItemRepository.findByCategory_Id(category.getId());

        CategoryMenuDTO dto = new CategoryMenuDTO(
                category.getName(),
                items
        );

        response.add(dto);
    }

    return response;
}

}