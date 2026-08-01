package Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.service.impl;

import jakarta.transaction.Transactional;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dao.CartDao;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dao.FoodItemDao;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dao.UserDao;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dto.AddToCartRequest;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dto.CartItemResponseDTO;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dto.CartResponseDTO;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.entity.CartEntity;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.entity.CartItemEntity;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.entity.FoodItemEntity;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.entity.UserEntity;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.exception.DataNotFoundException;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.service.CartService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class CartServiceIMPL implements CartService {

    private final CartDao cartDao;
    private final FoodItemDao foodItemDao;
    private final UserDao userDao;

    @Override
    public void addItemToCart(String userEmail, AddToCartRequest request) {
        UserEntity user = userDao.findUserByEmail(userEmail)
                .orElseThrow(() -> new DataNotFoundException("User not found"));
        CartEntity cart = cartDao.findCartByUserId(user.getId())
                .orElseThrow(() -> new DataNotFoundException("Cart not found"));
        FoodItemEntity foodItem = foodItemDao.findById(request.getFoodItemId())
                .orElseThrow(() -> new DataNotFoundException("Food item not found"));

        CartItemEntity existingItem = cart.getItems().stream()
                .filter(item -> item.getFoodItem().getId().equals(foodItem.getId()))
                .findFirst()
                .orElse(null);

        if (existingItem != null) {
            existingItem.setQuantity(existingItem.getQuantity() + request.getQuantity());
        } else {
            CartItemEntity cartItem = new CartItemEntity();
            cartItem.setCart(cart);
            cartItem.setFoodItem(foodItem);
            cartItem.setQuantity(request.getQuantity());
            cart.getItems().add(cartItem);
        }
        cartDao.save(cart);
    }

    @Override
    public CartResponseDTO getCartByUser(String userEmail) {
        UserEntity user = userDao.findUserByEmail(userEmail)
                .orElseThrow(() -> new DataNotFoundException("User not found"));
        CartEntity cart = cartDao.findCartByUserId(user.getId())
                .orElseThrow(() -> new DataNotFoundException("Cart not found"));

        CartResponseDTO cartDTO = new CartResponseDTO();
        cartDTO.setId(cart.getId());
        cartDTO.setUserId(user.getId());

        double aggregateTotal = 0.0;
        List<CartItemResponseDTO> itemDTOList = new ArrayList<>();

        for (CartItemEntity item : cart.getItems()) {
            CartItemResponseDTO itemDTO = new CartItemResponseDTO();
            itemDTO.setId(item.getId());
            itemDTO.setFoodItemId(item.getFoodItem().getId());
            itemDTO.setFoodItemName(item.getFoodItem().getName());
            itemDTO.setUnitPrice(item.getFoodItem().getPrice());
            itemDTO.setQuantity(item.getQuantity());
            
            double subTotal = item.getFoodItem().getPrice() * item.getQuantity();
            itemDTO.setSubTotal(subTotal);
            aggregateTotal += subTotal;

            itemDTOList.add(itemDTO);
        }

        cartDTO.setItems(itemDTOList);
        cartDTO.setTotalAmount(aggregateTotal);
        return cartDTO;
    }

    @Override
    public void clearCart(String userEmail) {
        UserEntity user = userDao.findUserByEmail(userEmail)
                .orElseThrow(() -> new DataNotFoundException("User not found"));
        CartEntity cart = cartDao.findCartByUserId(user.getId())
                .orElseThrow(() -> new DataNotFoundException("Cart not found"));

        cart.getItems().clear();
        cartDao.save(cart);
    }
}