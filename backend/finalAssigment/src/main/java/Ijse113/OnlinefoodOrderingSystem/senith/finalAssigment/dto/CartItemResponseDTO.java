package Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dto;

import lombok.Data;

@Data
public class CartItemResponseDTO {
    private Long id;
    private Long foodItemId;
    private String foodItemName;
    private Double unitPrice;
    private Integer quantity;
    private Double subTotal;
}
