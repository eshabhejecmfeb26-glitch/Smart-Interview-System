package com.smartinterview.dto;

import com.smartinterview.entity.User;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserDTO {

    private Integer userId;
    private String fullName;
    private String email;
    private String phone;
    private User.Role role;
}