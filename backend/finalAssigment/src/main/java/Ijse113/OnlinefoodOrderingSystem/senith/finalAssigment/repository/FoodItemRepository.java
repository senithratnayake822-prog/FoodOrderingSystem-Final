package Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.entity.FoodItemEntity;

import java.util.List;

public interface FoodItemRepository extends JpaRepository<FoodItemEntity, Long> {
    List<FoodItemEntity> findByCategoryId(Long categoryId);
}