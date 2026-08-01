package Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.entity.OrderEntity;

import java.util.List;

public interface OrderRepository extends JpaRepository<OrderEntity, Long> {
    List<OrderEntity> findByUserId(Long userId);
}
