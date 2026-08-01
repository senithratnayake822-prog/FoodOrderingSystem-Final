package Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dto;

import lombok.Data;
import java.util.List;

@Data
public class OrderItemResponseDTO {
    private Long id;
    private Long foodItemId;
    private String name;
    private String foodItemName;
    private Double price;
    private Integer quantity;
    private String size;
    private List<String> extras;
    private String image;
    private Double orderedPrice;
}