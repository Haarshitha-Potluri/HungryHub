package com.quickbite.quickbite.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

import com.quickbite.quickbite.model.Order;
import com.quickbite.quickbite.service.OrderService; // ✅ IMPORTANT

@RestController
@RequestMapping("/api")
@CrossOrigin
public class OrderController {

    // ❌ REMOVE THIS
    // private OrderRepository orderRepository;

    // ✅ ADD THIS
    @Autowired
    private OrderService orderService;

    // ================= PLACE ORDER =================
    @PostMapping("/orders")
    public Order placeOrder(@RequestBody Order order){
        return orderService.placeOrder(order); // ✅ FIXED
    }

    // ================= GET ALL ORDERS =================
    @GetMapping("/orders")
    public List<Order> getOrders(){
        return orderService.getAllOrders();
    }

    @DeleteMapping("/orders")
public String deleteAllOrders(){
    orderService.deleteAllOrders();
    return "All orders deleted successfully";
}
}