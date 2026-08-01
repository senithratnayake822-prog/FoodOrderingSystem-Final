package Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.entity.PaymentEntity;

public interface PaymentRepository extends JpaRepository<PaymentEntity, Long> {
}