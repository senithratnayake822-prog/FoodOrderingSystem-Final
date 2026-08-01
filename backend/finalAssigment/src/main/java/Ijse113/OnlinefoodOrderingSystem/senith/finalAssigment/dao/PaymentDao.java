package Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dao;

import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.entity.PaymentEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PaymentDao extends JpaRepository<PaymentEntity, Long> {
}