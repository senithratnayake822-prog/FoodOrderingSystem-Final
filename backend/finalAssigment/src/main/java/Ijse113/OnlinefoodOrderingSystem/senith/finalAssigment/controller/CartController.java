package Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.controller;

import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dto.AddToCartRequest;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dto.CartResponseDTO;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.service.CartService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cart")
@RequiredArgsConstructor
public class CartController {

    private final CartService cartService;

    @PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Void> addItemToCart(@AuthenticationPrincipal String email, @RequestBody AddToCartRequest request) {
        cartService.addItemToCart(email, request);
        return new ResponseEntity<>(HttpStatus.OK);
    }

    @GetMapping(produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<CartResponseDTO> getCart(@AuthenticationPrincipal String email) {
        return new ResponseEntity<>(cartService.getCartByUser(email), HttpStatus.OK);
    }

    @DeleteMapping
    public ResponseEntity<Void> clearCart(@AuthenticationPrincipal String email) {
        cartService.clearCart(email);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}
    

