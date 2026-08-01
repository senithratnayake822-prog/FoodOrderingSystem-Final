package Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dao;

import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.entity.CategoryEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface CategoryDao extends JpaRepository<CategoryEntity, Long> {
    Optional<CategoryEntity> findCategoryByName(String name);
}
