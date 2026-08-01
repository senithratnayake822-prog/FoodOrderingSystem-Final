package Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dto;

import lombok.Data;
import java.util.List;

@Data
public class CartResponseDTO {
    private Long id;
    private Long userId;
    private List<CartItemResponseDTO> items;
    private Double totalAmount;
}
