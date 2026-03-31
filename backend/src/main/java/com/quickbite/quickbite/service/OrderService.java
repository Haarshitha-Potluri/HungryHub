package com.quickbite.quickbite.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

import com.quickbite.quickbite.model.Order;
import com.quickbite.quickbite.model.User;
import com.quickbite.quickbite.repository.OrderRepository;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private EmailService emailService;

    public Order placeOrder(Order order){

        order.setStatus("PLACED");
        order.setOrderDate(java.time.LocalDateTime.now());

        Order savedOrder = orderRepository.save(order);

        // ✅ Fetch user from order
        User user = savedOrder.getUser();

        if(user != null){
            emailService.sendEmail(
                user.getEmail(),
                "Order Confirmed 🍔",
                "Hi " + user.getUsername() + ",\n\n" +
                "Your order has been placed successfully!\n" +
                "Total: ₹" + savedOrder.getTotalPrice()
            );
        }

        return savedOrder;
    }

    public List<Order> getAllOrders(){
        return orderRepository.findAll();
    }

    public void deleteAllOrders(){
    orderRepository.deleteAll();
}
}
 