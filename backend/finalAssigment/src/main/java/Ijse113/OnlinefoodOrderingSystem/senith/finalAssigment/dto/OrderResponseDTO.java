package Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dto;

import java.time.LocalDateTime;
import java.util.List;
import lombok.Data;

@Data
public class OrderResponseDTO {
    private Long id;
    private Long userId;
    private Double totalAmount;
    private Double total;
    private Double subtotal;
    private Double deliveryFee;
    private Double discount;
    private String status;
    private String orderStatus; 
    private String address;
    private LocalDateTime orderDate;
    private LocalDateTime createdAt;
    private List<OrderItemResponseDTO> items;
    private PaymentResponseDTO payment;
    private DriverDTO driver;

    @Data
    public static class DriverDTO {
        private String name;
        private String phone;
        private Double rating;
        private String avatarUrl;
    }
}

