package Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.service;

import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dto.SignUpRequest;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dto.UserResponseDTO;

import java.util.List;

public interface UserService {
    void registerUser(SignUpRequest signUpRequest);
    UserResponseDTO getSelectedUser(Long id);
    UserResponseDTO getUserByEmail(String email);
    List<UserResponseDTO> getAllUsers();
    UserResponseDTO updateUserProfile(String email, UserResponseDTO dto);
}