package Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dto;

import lombok.Data;

@Data
public class FoodItemDTO {
    private Long id;
    private String name;
    private String description;
    private Double price;
    private String image;
    private Double rating;
    private Boolean isHotDeal;
    private Integer discountPercentage;
    private Boolean isAvailable;
    private String restaurantId;
    private String status; 
    private Long categoryId;
    private String categoryName;
}
