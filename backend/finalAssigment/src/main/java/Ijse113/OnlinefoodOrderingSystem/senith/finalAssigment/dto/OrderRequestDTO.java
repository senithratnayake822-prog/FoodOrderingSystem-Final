package Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dto;

import lombok.Data;
import java.util.List;

@Data
public class OrderRequestDTO {
    private List<OrderItemRequestDTO> items;
    private Double subtotal;
    private Double deliveryFee;
    private Double discount;
    private Double total;
    private String paymentMethod;
    private String paymentStatus;

    @Data
    public static class OrderItemRequestDTO {
        private Long foodItemId;
        private String name;
        private Double price;
        private Integer quantity;
        private String size;
        private List<String> extras;
        private String image;
    }
}

