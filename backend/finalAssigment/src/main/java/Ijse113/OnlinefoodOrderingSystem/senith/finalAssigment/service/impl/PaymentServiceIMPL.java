package Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.service.impl;

import jakarta.transaction.Transactional;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dao.OrderDao;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dto.PaymentResponseDTO;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.entity.OrderEntity;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.entity.PaymentEntity;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.exception.DataNotFoundException;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.service.PaymentService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Transactional
public class PaymentServiceIMPL implements PaymentService {

    private final OrderDao orderDao;

    @Override
    public PaymentResponseDTO getPaymentDetailsByOrderId(Long orderId) {
        OrderEntity order = orderDao.findById(orderId)
                .orElseThrow(() -> new DataNotFoundException("Order not found"));
        
        PaymentEntity payment = order.getPayment();
        if (payment == null) {
            throw new DataNotFoundException("Payment details not found for this order");
        }

        PaymentResponseDTO dto = new PaymentResponseDTO();
        dto.setId(payment.getId());
        dto.setPaymentMethod(payment.getPaymentMethod());
        dto.setPaymentStatus(payment.getStatus().name());
        dto.setPaymentDate(payment.getPaymentDate());
        
        return dto;
    }
}
