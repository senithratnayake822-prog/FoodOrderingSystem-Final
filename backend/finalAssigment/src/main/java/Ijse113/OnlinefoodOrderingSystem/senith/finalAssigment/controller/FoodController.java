package Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.controller;

import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dto.FoodItemDTO;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.service.FoodItemService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/food")
@RequiredArgsConstructor
public class FoodController {

    private final FoodItemService foodItemService;

    @PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Void> saveFoodItem(@RequestBody FoodItemDTO foodItemDTO) {
        foodItemService.saveFoodItem(foodItemDTO);
        return new ResponseEntity<>(HttpStatus.CREATED);
    }

    @GetMapping(value = "/{id}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<FoodItemDTO> getSelectedFoodItem(@PathVariable("id") Long id) {
        return new ResponseEntity<>(foodItemService.getSelectedFoodItem(id), HttpStatus.OK);
    }

    @GetMapping(produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<List<FoodItemDTO>> getAllFoodItems() {
        return new ResponseEntity<>(foodItemService.getAllFoodItems(), HttpStatus.OK);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteFoodItem(@PathVariable("id") Long id) {
        foodItemService.deleteFoodItem(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }

    @PatchMapping(value = "/{id}", consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Void> updateFoodItem(@PathVariable("id") Long id, @RequestBody FoodItemDTO updatedFoodItem) {
        foodItemService.updateFoodItem(id, updatedFoodItem);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}