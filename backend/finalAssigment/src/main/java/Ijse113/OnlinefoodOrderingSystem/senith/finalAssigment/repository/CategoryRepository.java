package Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.entity.CategoryEntity;

import java.util.Optional;

public interface CategoryRepository extends JpaRepository<CategoryEntity, Long> {
    Optional<CategoryEntity> findByName(String name);
}
