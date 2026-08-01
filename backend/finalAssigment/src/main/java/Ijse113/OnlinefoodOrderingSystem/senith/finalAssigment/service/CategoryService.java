package Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.service;

import java.util.List;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dto.CategoryDTO;

public interface CategoryService {
    void saveCategory(CategoryDTO categoryDTO);
    CategoryDTO getSelectedCategory(Long id);
    List<CategoryDTO> getAllCategories();
    void deleteCategory(Long id);
    void updateCategory(Long id, CategoryDTO updatedCategory);
}