package Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "order_items")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class OrderItemEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "order_id", nullable = false)
    private OrderEntity order;

    @ManyToOne
    @JoinColumn(name = "food_item_id")
    private FoodItemEntity foodItem;

    private String name;
    private String size;
    private String extras;
    private String image;

    @Column(nullable = false)
    private Integer quantity;

    @Column(nullable = false)
    private Double price; 
}
