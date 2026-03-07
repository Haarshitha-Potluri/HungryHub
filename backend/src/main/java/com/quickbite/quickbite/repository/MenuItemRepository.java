package com.quickbite.quickbite.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import com.quickbite.quickbite.model.MenuItem;

public interface MenuItemRepository extends JpaRepository<MenuItem,Long>{

    List<MenuItem> findByRestaurant_Id(Long restaurantId);

    List<MenuItem> findByCategory_Id(Long categoryId);

}