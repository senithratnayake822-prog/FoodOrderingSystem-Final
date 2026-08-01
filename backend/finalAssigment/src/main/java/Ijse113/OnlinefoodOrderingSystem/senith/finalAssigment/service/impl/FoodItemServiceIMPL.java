package Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.service.impl;

import jakarta.transaction.Transactional;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dao.CategoryDao;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dao.FoodItemDao;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dto.FoodItemDTO;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.entity.CategoryEntity;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.entity.FoodItemEntity;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.entity.FoodStatus;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.exception.DataNotFoundException;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.service.FoodItemService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class FoodItemServiceIMPL implements FoodItemService {

    private final FoodItemDao foodItemDao;
    private final CategoryDao categoryDao;

    @Override
    public void saveFoodItem(FoodItemDTO foodItemDTO) {
        CategoryEntity category = categoryDao.findById(foodItemDTO.getCategoryId())
                .orElseThrow(() -> new DataNotFoundException("Category Not Found"));

        FoodItemEntity foodItem = new FoodItemEntity();
        foodItem.setName(foodItemDTO.getName());
        foodItem.setDescription(foodItemDTO.getDescription());
        foodItem.setPrice(foodItemDTO.getPrice());
        foodItem.setImage(foodItemDTO.getImage() != null ? foodItemDTO.getImage() : "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop&q=60");
        foodItem.setRating(foodItemDTO.getRating() != null ? foodItemDTO.getRating() : 4.8);
        foodItem.setIsHotDeal(foodItemDTO.getIsHotDeal() != null ? foodItemDTO.getIsHotDeal() : false);
        foodItem.setDiscountPercentage(foodItemDTO.getDiscountPercentage() != null ? foodItemDTO.getDiscountPercentage() : 0);
        foodItem.setIsAvailable(foodItemDTO.getIsAvailable() != null ? foodItemDTO.getIsAvailable() : true);
        foodItem.setRestaurantId(foodItemDTO.getRestaurantId() != null ? foodItemDTO.getRestaurantId() : "rest-1");
        foodItem.setStatus(foodItemDTO.getStatus() != null ? FoodStatus.valueOf(foodItemDTO.getStatus().toUpperCase()) : FoodStatus.AVAILABLE);
        foodItem.setCategory(category);
        
        foodItemDao.save(foodItem);
    }

    @Override
    public FoodItemDTO getSelectedFoodItem(Long id) {
        FoodItemEntity foodItem = foodItemDao.findById(id)
                .orElseThrow(() -> new DataNotFoundException("Food Item Not Found"));
        
        return mapToDTO(foodItem);
    }

    @Override
    public List<FoodItemDTO> getAllFoodItems() {
        return foodItemDao.findAll().stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public void deleteFoodItem(Long id) {
        FoodItemEntity foodItem = foodItemDao.findById(id)
                .orElseThrow(() -> new DataNotFoundException("Food Item Not Found"));
        foodItemDao.delete(foodItem);
    }

    @Override
    public void updateFoodItem(Long id, FoodItemDTO updatedFoodItem) {
        FoodItemEntity foodItem = foodItemDao.findById(id)
                .orElseThrow(() -> new DataNotFoundException("Food Item Not Found"));
        
        if (updatedFoodItem.getCategoryId() != null) {
            CategoryEntity category = categoryDao.findById(updatedFoodItem.getCategoryId())
                    .orElseThrow(() -> new DataNotFoundException("Category Not Found"));
            foodItem.setCategory(category);
        }

        if (updatedFoodItem.getName() != null) foodItem.setName(updatedFoodItem.getName());
        if (updatedFoodItem.getDescription() != null) foodItem.setDescription(updatedFoodItem.getDescription());
        if (updatedFoodItem.getPrice() != null) foodItem.setPrice(updatedFoodItem.getPrice());
        if (updatedFoodItem.getImage() != null) foodItem.setImage(updatedFoodItem.getImage());
        if (updatedFoodItem.getRating() != null) foodItem.setRating(updatedFoodItem.getRating());
        if (updatedFoodItem.getIsHotDeal() != null) foodItem.setIsHotDeal(updatedFoodItem.getIsHotDeal());
        if (updatedFoodItem.getDiscountPercentage() != null) foodItem.setDiscountPercentage(updatedFoodItem.getDiscountPercentage());
        if (updatedFoodItem.getIsAvailable() != null) foodItem.setIsAvailable(updatedFoodItem.getIsAvailable());
        if (updatedFoodItem.getRestaurantId() != null) foodItem.setRestaurantId(updatedFoodItem.getRestaurantId());
        if (updatedFoodItem.getStatus() != null) foodItem.setStatus(FoodStatus.valueOf(updatedFoodItem.getStatus().toUpperCase()));
    }

    private FoodItemDTO mapToDTO(FoodItemEntity foodItem) {
        FoodItemDTO dto = new FoodItemDTO();
        dto.setId(foodItem.getId());
        dto.setName(foodItem.getName());
        dto.setDescription(foodItem.getDescription());
        dto.setPrice(foodItem.getPrice());
        dto.setImage(foodItem.getImage() != null ? foodItem.getImage() : "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop&q=60");
        dto.setRating(foodItem.getRating() != null ? foodItem.getRating() : 4.8);
        dto.setIsHotDeal(foodItem.getIsHotDeal() != null ? foodItem.getIsHotDeal() : false);
        dto.setDiscountPercentage(foodItem.getDiscountPercentage() != null ? foodItem.getDiscountPercentage() : 0);
        dto.setIsAvailable(foodItem.getIsAvailable() != null ? foodItem.getIsAvailable() : true);
        dto.setRestaurantId(foodItem.getRestaurantId() != null ? foodItem.getRestaurantId() : "rest-1");
        dto.setStatus(foodItem.getStatus() != null ? foodItem.getStatus().name() : "AVAILABLE");
        dto.setCategoryId(foodItem.getCategory().getId());
        dto.setCategoryName(foodItem.getCategory().getName());
        return dto;
    }
}
