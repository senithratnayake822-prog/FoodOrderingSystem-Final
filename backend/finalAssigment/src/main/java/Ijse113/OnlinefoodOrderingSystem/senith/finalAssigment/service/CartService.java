package Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.service;

import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dto.AddToCartRequest;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dto.CartResponseDTO;

public interface CartService {
    void addItemToCart(String userEmail, AddToCartRequest request);
    CartResponseDTO getCartByUser(String userEmail);
    void clearCart(String userEmail);
}
