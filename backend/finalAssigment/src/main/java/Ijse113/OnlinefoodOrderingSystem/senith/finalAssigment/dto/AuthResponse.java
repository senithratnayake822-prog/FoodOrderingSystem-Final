package Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@AllArgsConstructor
@NoArgsConstructor
@Data
public class AuthResponse {
    private String jwtToken;
    private String token;
    private String email;
    private String role;
    private UserResponseDTO user;

    public AuthResponse(String jwtToken, String email, String role, UserResponseDTO user) {
        this.jwtToken = jwtToken;
        this.token = jwtToken;
        this.email = email;
        this.role = role;
        this.user = user;
    }
}
