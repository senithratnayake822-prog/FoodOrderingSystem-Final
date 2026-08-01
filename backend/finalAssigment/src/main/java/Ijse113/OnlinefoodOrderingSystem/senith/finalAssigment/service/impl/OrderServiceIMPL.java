package Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.service.impl;

import jakarta.transaction.Transactional;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dao.CartDao;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dao.FoodItemDao;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dao.OrderDao;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dao.UserDao;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dto.OrderItemResponseDTO;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dto.OrderRequestDTO;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dto.OrderResponseDTO;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dto.PaymentResponseDTO;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.entity.*;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.exception.DataNotFoundException;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class OrderServiceIMPL implements OrderService {

    private final OrderDao orderDao;
    private final UserDao userDao;
    private final CartDao cartDao;
    private final FoodItemDao foodItemDao;

    @Override
    public OrderResponseDTO placeOrder(String userEmail, OrderRequestDTO orderRequestDTO) {
        UserEntity user = userDao.findUserByEmail(userEmail)
                .orElseThrow(() -> new DataNotFoundException("User not found"));

        OrderEntity order = new OrderEntity();
        order.setUser(user);
        order.setStatus(OrderStatus.PLACED);
        order.setAddress(user.getAddress() != null && !user.getAddress().isBlank() ? user.getAddress() : "123 Main Street, City");

        double aggregateTotal = 0.0;

        if (orderRequestDTO.getItems() != null && !orderRequestDTO.getItems().isEmpty()) {
            for (OrderRequestDTO.OrderItemRequestDTO itemReq : orderRequestDTO.getItems()) {
                OrderItemEntity orderItem = new OrderItemEntity();
                orderItem.setOrder(order);
                if (itemReq.getFoodItemId() != null) {
                    foodItemDao.findById(itemReq.getFoodItemId()).ifPresent(orderItem::setFoodItem);
                }
                orderItem.setName(itemReq.getName());
                orderItem.setQuantity(itemReq.getQuantity() != null ? itemReq.getQuantity() : 1);
                orderItem.setPrice(itemReq.getPrice() != null ? itemReq.getPrice() : 0.0);
                orderItem.setSize(itemReq.getSize());
                if (itemReq.getExtras() != null && !itemReq.getExtras().isEmpty()) {
                    orderItem.setExtras(String.join(", ", itemReq.getExtras()));
                }
                orderItem.setImage(itemReq.getImage());

                aggregateTotal += orderItem.getPrice() * orderItem.getQuantity();
                order.getItems().add(orderItem);
            }
            order.setSubtotal(orderRequestDTO.getSubtotal() != null ? orderRequestDTO.getSubtotal() : aggregateTotal);
            order.setDeliveryFee(orderRequestDTO.getDeliveryFee() != null ? orderRequestDTO.getDeliveryFee() : 0.0);
            order.setDiscount(orderRequestDTO.getDiscount() != null ? orderRequestDTO.getDiscount() : 0.0);
            order.setTotalAmount(orderRequestDTO.getTotal() != null ? orderRequestDTO.getTotal() : (order.getSubtotal() + order.getDeliveryFee() - order.getDiscount()));
        } else {
            CartEntity cart = cartDao.findCartByUserId(user.getId()).orElse(null);
            if (cart != null && !cart.getItems().isEmpty()) {
                for (CartItemEntity cartItem : cart.getItems()) {
                    OrderItemEntity orderItem = new OrderItemEntity();
                    orderItem.setOrder(order);
                    orderItem.setFoodItem(cartItem.getFoodItem());
                    orderItem.setName(cartItem.getFoodItem().getName());
                    orderItem.setQuantity(cartItem.getQuantity());
                    orderItem.setPrice(cartItem.getFoodItem().getPrice());
                    orderItem.setImage(cartItem.getFoodItem().getImage());
                    
                    aggregateTotal += cartItem.getFoodItem().getPrice() * cartItem.getQuantity();
                    order.getItems().add(orderItem);
                }
                order.setSubtotal(aggregateTotal);
                order.setDeliveryFee(0.0);
                order.setDiscount(0.0);
                order.setTotalAmount(aggregateTotal);
                
                cart.getItems().clear();
                cartDao.save(cart);
            }
        }

        if (orderRequestDTO.getPaymentMethod() != null) {
            PaymentEntity payment = new PaymentEntity();
            payment.setOrder(order);
            payment.setPaymentMethod(orderRequestDTO.getPaymentMethod());
            payment.setStatus(orderRequestDTO.getPaymentMethod().equalsIgnoreCase("CASH") ? PaymentStatus.PENDING : PaymentStatus.COMPLETED);
            order.setPayment(payment);
        }

        OrderEntity savedOrder = orderDao.save(order);
        return mapToDTO(savedOrder);
    }

    @Override
    public OrderResponseDTO getSelectedOrder(Long orderId) {
        OrderEntity order = orderDao.findById(orderId)
                .orElseThrow(() -> new DataNotFoundException("Order details not found"));
        return mapToDTO(order);
    }

    @Override
    public List<OrderResponseDTO> getOrdersByUser(String userEmail) {
        UserEntity user = userDao.findUserByEmail(userEmail)
                .orElseThrow(() -> new DataNotFoundException("User profile not found"));
        return orderDao.findOrdersByUserId(user.getId()).stream().map(this::mapToDTO).collect(Collectors.toList());
    }

    @Override
    public List<OrderResponseDTO> getAllOrders() {
        return orderDao.findAll().stream().map(this::mapToDTO).collect(Collectors.toList());
    }

    @Override
    public void updateOrderStatus(Long orderId, String status) {
        OrderEntity order = orderDao.findById(orderId)
                .orElseThrow(() -> new DataNotFoundException("Target order structure not found"));
        order.setStatus(OrderStatus.valueOf(status.toUpperCase()));
    }

    private OrderResponseDTO mapToDTO(OrderEntity order) {
        OrderResponseDTO dto = new OrderResponseDTO();
        dto.setId(order.getId());
        dto.setUserId(order.getUser() != null ? order.getUser().getId() : null);
        dto.setTotalAmount(order.getTotalAmount() != null ? order.getTotalAmount() : 0.0);
        dto.setTotal(order.getTotalAmount() != null ? order.getTotalAmount() : 0.0);
        dto.setSubtotal(order.getSubtotal() != null ? order.getSubtotal() : order.getTotalAmount());
        dto.setDeliveryFee(order.getDeliveryFee() != null ? order.getDeliveryFee() : 0.0);
        dto.setDiscount(order.getDiscount() != null ? order.getDiscount() : 0.0);
        dto.setStatus(order.getStatus().name());
        dto.setOrderStatus(order.getStatus().name());
        dto.setAddress(order.getAddress() != null ? order.getAddress() : (order.getUser() != null && order.getUser().getAddress() != null ? order.getUser().getAddress() : "123 Main St"));
        dto.setOrderDate(order.getOrderDate());
        dto.setCreatedAt(order.getOrderDate());

        dto.setItems(order.getItems().stream().map(item -> {
            OrderItemResponseDTO itemDTO = new OrderItemResponseDTO();
            itemDTO.setId(item.getId());
            if (item.getFoodItem() != null) {
                itemDTO.setFoodItemId(item.getFoodItem().getId());
            }
            itemDTO.setName(item.getName() != null ? item.getName() : (item.getFoodItem() != null ? item.getFoodItem().getName() : "Food Item"));
            itemDTO.setFoodItemName(itemDTO.getName());
            itemDTO.setPrice(item.getPrice() != null ? item.getPrice() : 0.0);
            itemDTO.setOrderedPrice(itemDTO.getPrice());
            itemDTO.setQuantity(item.getQuantity() != null ? item.getQuantity() : 1);
            itemDTO.setSize(item.getSize());
            if (item.getExtras() != null && !item.getExtras().isBlank()) {
                itemDTO.setExtras(Arrays.asList(item.getExtras().split(",\\s*")));
            }
            itemDTO.setImage(item.getImage() != null ? item.getImage() : (item.getFoodItem() != null ? item.getFoodItem().getImage() : "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop&q=60"));
            return itemDTO;
        }).collect(Collectors.toList()));

        if (order.getPayment() != null) {
            PaymentResponseDTO payDTO = new PaymentResponseDTO();
            payDTO.setId(order.getPayment().getId());
            payDTO.setPaymentMethod(order.getPayment().getPaymentMethod());
            payDTO.setPaymentStatus(order.getPayment().getStatus() != null ? order.getPayment().getStatus().name() : "PENDING");
            payDTO.setPaymentDate(order.getPayment().getPaymentDate());
            dto.setPayment(payDTO);
        }

        OrderResponseDTO.DriverDTO driver = new OrderResponseDTO.DriverDTO();
        driver.setName("Alex Rivera");
        driver.setPhone("+1 555 019 2831");
        driver.setRating(4.9);
        driver.setAvatarUrl("https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80");
        dto.setDriver(driver);

        return dto;
    }
}