package Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.controller;

import lombok.AllArgsConstructor;
import lombok.Data;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/promos")
public class PromoController {

    @Data
    @AllArgsConstructor
    public static class PromoCodeDTO {
        private String code;
        private Integer discountPercentage;
        private Double minOrderAmount;
        private String description;
    }

    @GetMapping(produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<List<PromoCodeDTO>> getAllPromos() {
        List<PromoCodeDTO> promos = List.of(
                new PromoCodeDTO("WELCOME10", 10, 15.0, "10% off your order (min $15)"),
                new PromoCodeDTO("FREEDEL", 0, 10.0, "Free delivery on orders over $10"),
                new PromoCodeDTO("HOTDEAL20", 20, 25.0, "20% off for hot deals (min $25)")
        );
        return new ResponseEntity<>(promos, HttpStatus.OK);
    }
}
