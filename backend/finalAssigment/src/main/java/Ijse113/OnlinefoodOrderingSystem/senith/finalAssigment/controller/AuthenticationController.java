package Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.controller;

import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.config.securityConfig.JwtUtils;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dto.AuthResponse;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dto.SignInRequest;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dto.SignUpRequest;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.dto.UserResponseDTO;
import Ijse113.OnlinefoodOrderingSystem.senith.finalAssigment.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthenticationController {

    private final UserService userService;
    private final AuthenticationManager authenticationManager;
    private final JwtUtils jwtUtils;

    @PostMapping(value = {"/signup", "/register"}, consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<AuthResponse> signUp(@RequestBody SignUpRequest signUpRequest) {
        userService.registerUser(signUpRequest);

        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(signUpRequest.getEmail(), signUpRequest.getPassword())
        );

        UserResponseDTO user = userService.getUserByEmail(signUpRequest.getEmail());
        String jwt = jwtUtils.generateToken(user.getEmail(), user.getRole());

        return new ResponseEntity<>(new AuthResponse(jwt, jwt, user.getEmail(), user.getRole(), user), HttpStatus.CREATED);
    }

    @PostMapping(value = {"/signin", "/login"}, consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<AuthResponse> signIn(@RequestBody SignInRequest signInRequest) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(signInRequest.getEmail(), signInRequest.getPassword())
        );

        UserResponseDTO user = userService.getUserByEmail(signInRequest.getEmail());
        String jwt = jwtUtils.generateToken(user.getEmail(), user.getRole());

        return new ResponseEntity<>(new AuthResponse(jwt, jwt, user.getEmail(), user.getRole(), user), HttpStatus.OK);
    }

    @GetMapping(value = "/me", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<UserResponseDTO> getMe(@AuthenticationPrincipal String email) {
        UserResponseDTO user = userService.getUserByEmail(email);
        return new ResponseEntity<>(user, HttpStatus.OK);
    }

    @PutMapping(value = "/profile", consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<UserResponseDTO> updateProfile(@AuthenticationPrincipal String email, @RequestBody UserResponseDTO updateDTO) {
        UserResponseDTO updatedUser = userService.updateUserProfile(email, updateDTO);
        return new ResponseEntity<>(updatedUser, HttpStatus.OK);
    }
}