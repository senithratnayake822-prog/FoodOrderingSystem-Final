package Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dao;

import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.entity.OrderEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OrderDao extends JpaRepository<OrderEntity, Long> {
    List<OrderEntity> findOrdersByUserId(Long userId);
}
