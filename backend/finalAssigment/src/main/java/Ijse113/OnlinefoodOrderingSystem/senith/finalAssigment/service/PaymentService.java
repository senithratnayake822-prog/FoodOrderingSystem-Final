package Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.service;

import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dto.PaymentResponseDTO;

public interface PaymentService {
    PaymentResponseDTO getPaymentDetailsByOrderId(Long orderId);
}