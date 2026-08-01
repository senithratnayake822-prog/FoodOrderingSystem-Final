package Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dto;

import lombok.Data;

@Data
public class AddToCartRequest {
    private Long foodItemId;
    private Integer quantity;
}
