package Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dao;

import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.entity.CartEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface CartDao extends JpaRepository<CartEntity, Long> {
    Optional<CartEntity> findCartByUserId(Long userId);
}
