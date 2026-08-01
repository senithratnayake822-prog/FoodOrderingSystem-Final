package Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.controller;

import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dto.OrderRequestDTO;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dto.OrderResponseDTO;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dto.UpdateOrderStatusRequest;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
public class OrderController {

    private final OrderService orderService;

    @PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<OrderResponseDTO> placeOrder(@AuthenticationPrincipal String email, @RequestBody OrderRequestDTO orderRequestDTO) {
        return new ResponseEntity<>(orderService.placeOrder(email, orderRequestDTO), HttpStatus.CREATED);
    }

    @GetMapping(value = "/{id}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<OrderResponseDTO> getSelectedOrder(@PathVariable("id") Long id) {
        return new ResponseEntity<>(orderService.getSelectedOrder(id), HttpStatus.OK);
    }

    @GetMapping(value = "/my-orders", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<List<OrderResponseDTO>> getMyOrders(@AuthenticationPrincipal String email) {
        return new ResponseEntity<>(orderService.getOrdersByUser(email), HttpStatus.OK);
    }

    @GetMapping(produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<List<OrderResponseDTO>> getAllOrders() {
        return new ResponseEntity<>(orderService.getAllOrders(), HttpStatus.OK);
    }

    @PatchMapping(value = "/{id}/status", consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Void> updateOrderStatus(@PathVariable("id") Long id, @RequestBody UpdateOrderStatusRequest request) {
        orderService.updateOrderStatus(id, request.getStatus());
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}
