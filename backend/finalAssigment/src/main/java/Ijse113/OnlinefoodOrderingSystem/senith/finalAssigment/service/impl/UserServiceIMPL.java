package Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.service.impl;

import jakarta.transaction.Transactional;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dao.CartDao;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dao.UserDao;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dto.SignUpRequest;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dto.UserResponseDTO;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.entity.CartEntity;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.entity.UserEntity;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.entity.UserRole;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.exception.DataNotFoundException;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class UserServiceIMPL implements UserService {

    private final UserDao userDao;
    private final CartDao cartDao;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void registerUser(SignUpRequest signUpRequest) {
        if (userDao.existsByEmail(signUpRequest.getEmail())) {
            throw new RuntimeException("Email already in use");
        }

        UserEntity user = new UserEntity();
        user.setEmail(signUpRequest.getEmail());
        user.setPassword(passwordEncoder.encode(signUpRequest.getPassword()));
        user.setName(signUpRequest.getName());
        user.setPhone(signUpRequest.getPhone());
        user.setRole(UserRole.valueOf(signUpRequest.getRole().toUpperCase()));

        UserEntity savedUser = userDao.save(user);

        if (savedUser.getRole() == UserRole.CUSTOMER) {
            CartEntity cart = new CartEntity();
            cart.setUser(savedUser);
            cartDao.save(cart);
        }
    }

    @Override
    public UserResponseDTO getSelectedUser(Long id) {
        UserEntity user = userDao.findById(id)
                .orElseThrow(() -> new DataNotFoundException("User Not Found"));
        return mapToDTO(user);
    }

    @Override
    public UserResponseDTO getUserByEmail(String email) {
        UserEntity user = userDao.findUserByEmail(email)
                .orElseThrow(() -> new DataNotFoundException("User Not Found"));
        return mapToDTO(user);
    }

    @Override
    public List<UserResponseDTO> getAllUsers() {
        return userDao.findAll().stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public UserResponseDTO updateUserProfile(String email, UserResponseDTO dto) {
        UserEntity user = userDao.findUserByEmail(email)
                .orElseThrow(() -> new DataNotFoundException("User Not Found"));
        if (dto.getName() != null) user.setName(dto.getName());
        if (dto.getPhone() != null) user.setPhone(dto.getPhone());
        if (dto.getAddress() != null) user.setAddress(dto.getAddress());
        UserEntity updated = userDao.save(user);
        return mapToDTO(updated);
    }

    private UserResponseDTO mapToDTO(UserEntity user) {
        UserResponseDTO dto = new UserResponseDTO();
        dto.setId(user.getId());
        dto.setEmail(user.getEmail());
        dto.setName(user.getName());
        dto.setPhone(user.getPhone());
        dto.setAddress(user.getAddress());
        dto.setRole(user.getRole().name().toLowerCase());
        return dto;
    }
}
