package Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.repository;

import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.entity.UserEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface UserRepository extends JpaRepository<UserEntity, Long> {
    Optional<UserEntity> findByEmail(String email);
    boolean existsByEmail(String email);
}