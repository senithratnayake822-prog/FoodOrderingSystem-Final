package Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.service;

import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dto.FoodItemDTO;
import java.util.List;

public interface FoodItemService {
    void saveFoodItem(FoodItemDTO foodItemDTO);
    FoodItemDTO getSelectedFoodItem(Long id);
    List<FoodItemDTO> getAllFoodItems();
    void deleteFoodItem(Long id);
    void updateFoodItem(Long id, FoodItemDTO updatedFoodItem);
}