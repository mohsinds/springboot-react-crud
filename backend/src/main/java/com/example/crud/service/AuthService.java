package com.example.crud.service;

import com.example.crud.dto.AuthRequest;
import com.example.crud.dto.AuthResponse;
import com.example.crud.entity.User;
import com.example.crud.exception.ApiException;
import com.example.crud.repository.UserRepository;
import com.example.crud.security.JwtTokenProvider;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider tokenProvider;
    private final AuthenticationManager authenticationManager;

    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder,
                       JwtTokenProvider tokenProvider, AuthenticationManager authenticationManager) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.tokenProvider = tokenProvider;
        this.authenticationManager = authenticationManager;
    }

    public AuthResponse signup(AuthRequest request) {
        validateAuthRequest(request, true);

        if (userRepository.existsByUsername(request.getUsername())) {
            throw new ApiException("Username already exists", HttpStatus.CONFLICT);
        }
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new ApiException("Email already registered", HttpStatus.CONFLICT);
        }

        User user = new User();
        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user = userRepository.save(user);

        String token = tokenProvider.generateToken(user);
        return new AuthResponse(token, user.getId(), user.getUsername(), user.getEmail(), "Registration successful");
    }

    public AuthResponse login(AuthRequest request) {
        validateAuthRequest(request, false);

        String usernameOrEmail = request.getUsername() != null && !request.getUsername().isBlank()
                ? request.getUsername()
                : request.getEmail();
        if (usernameOrEmail == null || usernameOrEmail.isBlank()) {
            throw new ApiException("Username or email is required", HttpStatus.BAD_REQUEST);
        }

        User user = findUserByUsernameOrEmail(usernameOrEmail);
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(user.getUsername(), request.getPassword())
        );
        String token = tokenProvider.generateToken(authentication);
        return new AuthResponse(token, user.getId(), user.getUsername(), user.getEmail(), "Login successful");
    }

    public User findUserByUsername(String username) {
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new ApiException("User not found", HttpStatus.NOT_FOUND));
    }

    private User findUserByUsernameOrEmail(String usernameOrEmail) {
        if (usernameOrEmail.contains("@")) {
            return userRepository.findByEmail(usernameOrEmail)
                    .orElseThrow(() -> new ApiException("Invalid credentials", HttpStatus.UNAUTHORIZED));
        }
        return userRepository.findByUsername(usernameOrEmail)
                .orElseThrow(() -> new ApiException("Invalid credentials", HttpStatus.UNAUTHORIZED));
    }

    private void validateAuthRequest(AuthRequest request, boolean isSignup) {
        if (request.getPassword() == null || request.getPassword().length() < 6) {
            throw new ApiException("Password must be at least 6 characters", HttpStatus.BAD_REQUEST);
        }
        if (isSignup) {
            if (request.getUsername() == null || request.getUsername().isBlank()) {
                throw new ApiException("Username is required", HttpStatus.BAD_REQUEST);
            }
            if (request.getEmail() == null || request.getEmail().isBlank()) {
                throw new ApiException("Email is required", HttpStatus.BAD_REQUEST);
            }
        }
    }
}
