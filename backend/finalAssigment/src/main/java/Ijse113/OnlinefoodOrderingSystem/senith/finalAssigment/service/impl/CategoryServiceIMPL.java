package Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.service.impl;

import java.util.List;
import java.util.stream.Collectors;

import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.entity.CategoryEntity;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dto.CategoryDTO;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dao.CategoryDao;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.service.CategoryService;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.exception.DataNotFoundException;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Transactional
public class CategoryServiceIMPL implements CategoryService {

    private final CategoryDao categoryDao;

    @Override
    public void saveCategory(CategoryDTO categoryDTO) {
        CategoryEntity category = new CategoryEntity();
        category.setName(categoryDTO.getName());
        category.setIcon(categoryDTO.getIcon() != null ? categoryDTO.getIcon() : "🍽️");
        categoryDao.save(category);
    }

    @Override
    public CategoryDTO getSelectedCategory(Long id) {
        CategoryEntity category = categoryDao.findById(id)
                .orElseThrow(() -> new DataNotFoundException("Category Not Found"));
        CategoryDTO dto = new CategoryDTO();
        dto.setId(category.getId());
        dto.setName(category.getName());
        dto.setIcon(category.getIcon() != null ? category.getIcon() : "🍽️");
        return dto;
    }

    @Override
    public List<CategoryDTO> getAllCategories() {
        return categoryDao.findAll().stream().map(category -> {
            CategoryDTO dto = new CategoryDTO();
            dto.setId(category.getId());
            dto.setName(category.getName());
            dto.setIcon(category.getIcon() != null ? category.getIcon() : "🍽️");
            return dto;
        }).collect(Collectors.toList());
    }

    @Override
    public void deleteCategory(Long id) {
        CategoryEntity category = categoryDao.findById(id)
                .orElseThrow(() -> new DataNotFoundException("Category Not Found"));
        categoryDao.delete(category);
    }

    @Override
    public void updateCategory(Long id, CategoryDTO updatedCategory) {
        CategoryEntity category = categoryDao.findById(id)
                .orElseThrow(() -> new DataNotFoundException("Category Not Found"));
        if (updatedCategory.getName() != null) category.setName(updatedCategory.getName());
        if (updatedCategory.getIcon() != null) category.setIcon(updatedCategory.getIcon());
    }
}
