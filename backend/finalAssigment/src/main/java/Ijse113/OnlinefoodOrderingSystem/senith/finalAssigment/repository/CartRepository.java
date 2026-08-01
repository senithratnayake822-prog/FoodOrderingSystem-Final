package Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.repository;

import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.entity.CartEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface CartRepository extends JpaRepository<CartEntity, Long> {
    Optional<CartEntity> findByUserId(Long userId);
}