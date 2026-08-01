package Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.service;

import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dto.OrderRequestDTO;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dto.OrderResponseDTO;

import java.util.List;

public interface OrderService {
    OrderResponseDTO placeOrder(String userEmail, OrderRequestDTO orderRequestDTO);
    OrderResponseDTO getSelectedOrder(Long orderId);
    List<OrderResponseDTO> getOrdersByUser(String userEmail);
    List<OrderResponseDTO> getAllOrders();
    void updateOrderStatus(Long orderId, String status);
}
