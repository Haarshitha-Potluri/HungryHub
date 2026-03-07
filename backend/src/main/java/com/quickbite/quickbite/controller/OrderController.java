package com.quickbite.quickbite.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

import com.quickbite.quickbite.model.Order;
import com.quickbite.quickbite.repository.OrderRepository;

@RestController
@RequestMapping("/api")
@CrossOrigin
public class OrderController {

    @Autowired
    private OrderRepository orderRepository;

    // Place order
    @PostMapping("/orders")
    public Order placeOrder(@RequestBody Order order){

        order.setStatus("PLACED");
        order.setOrderDate(LocalDateTime.now());

        return orderRepository.save(order);
    }

    // Get user orders
    @GetMapping("/orders")
    public List<Order> getOrders(){
        return orderRepository.findAll();
    }
}