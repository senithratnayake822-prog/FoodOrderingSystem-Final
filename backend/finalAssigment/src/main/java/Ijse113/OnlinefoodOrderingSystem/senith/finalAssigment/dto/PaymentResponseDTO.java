package Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dto;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class PaymentResponseDTO {
    private Long id;
    private String paymentMethod;
    private String paymentStatus; 
    private LocalDateTime paymentDate;
}
