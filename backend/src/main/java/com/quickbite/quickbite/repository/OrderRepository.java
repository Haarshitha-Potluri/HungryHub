package com.quickbite.quickbite.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.quickbite.quickbite.model.Order;
import java.util.List;

public interface OrderRepository extends JpaRepository<Order,Long>{

    List<Order> findByStatusNot(String status);

}