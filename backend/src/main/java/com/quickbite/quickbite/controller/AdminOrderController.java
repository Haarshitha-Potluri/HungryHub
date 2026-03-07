package com.quickbite.quickbite.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

import com.quickbite.quickbite.model.Order;
import com.quickbite.quickbite.repository.OrderRepository;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin
public class AdminOrderController {

    @Autowired
    private OrderRepository orderRepository;

    // Get all orders
    @GetMapping("/orders")
public List<Order> getAllOrders(){

    return orderRepository.findByStatusNot("DELIVERED");

}

    // Update order status
    @PostMapping("/orders/{id}/status")
    public Order updateStatus(@PathVariable Long id, @RequestBody Order order){

        Order existing = orderRepository.findById(id).orElse(null);

        if(existing != null){
            existing.setStatus(order.getStatus());
            return orderRepository.save(existing);
        }

        return null;
    }
}