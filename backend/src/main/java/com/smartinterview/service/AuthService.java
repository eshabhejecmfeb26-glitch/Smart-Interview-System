package com.smartinterview.service;

import com.smartinterview.dto.LoginRequest;
import com.smartinterview.dto.LoginResponse;
import com.smartinterview.dto.RegisterRequest;
import com.smartinterview.dto.UserDTO;
import com.smartinterview.entity.User;
import com.smartinterview.repository.UserRepository;
import com.smartinterview.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    private final AuthenticationManager authenticationManager;

    public UserDTO register(RegisterRequest request) {

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already registered");
        }

        User user = new User();

        user.setFullName(request.getFullName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setPhone(request.getPhone());

        User.Role role = request.getRole();

        if (role == null) {
            role = User.Role.CANDIDATE;
        }

        user.setRole(role);

        User savedUser = userRepository.save(user);

        UserDTO userDTO = new UserDTO();

        userDTO.setUserId(savedUser.getUserId());
        userDTO.setFullName(savedUser.getFullName());
        userDTO.setEmail(savedUser.getEmail());
        userDTO.setPhone(savedUser.getPhone());
        userDTO.setRole(savedUser.getRole());

        return userDTO;
    }

    public LoginResponse login(LoginRequest request) {

        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()
                )
        );

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));

        String token = jwtUtil.generateToken(user.getEmail());

        UserDTO userDTO = new UserDTO();

        userDTO.setUserId(user.getUserId());
        userDTO.setFullName(user.getFullName());
        userDTO.setEmail(user.getEmail());
        userDTO.setPhone(user.getPhone());
        userDTO.setRole(user.getRole());

        return new LoginResponse(
                token,
                user.getRole().name(),
                userDTO
        );
    }
}