package Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dao;

import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.entity.FoodItemEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface FoodItemDao extends JpaRepository<FoodItemEntity, Long> {
    List<FoodItemEntity> findFoodItemsByCategoryId(Long categoryId);
}