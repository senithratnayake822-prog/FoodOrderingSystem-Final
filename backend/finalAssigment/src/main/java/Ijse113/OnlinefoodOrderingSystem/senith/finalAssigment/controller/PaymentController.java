package Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.controller;

import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dto.PaymentResponseDTO;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.service.PaymentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/payments")
@RequiredArgsConstructor
public class PaymentController {

    private final PaymentService paymentService;

    @GetMapping(value = "/order/{orderId}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<PaymentResponseDTO> getPaymentDetailsByOrderId(@PathVariable("orderId") Long orderId) {
        return new ResponseEntity<>(paymentService.getPaymentDetailsByOrderId(orderId), HttpStatus.OK);
    }
}