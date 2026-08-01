package Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.entity.CartItemEntity;

public interface CartItemRepository extends JpaRepository<CartItemEntity, Long> {
}