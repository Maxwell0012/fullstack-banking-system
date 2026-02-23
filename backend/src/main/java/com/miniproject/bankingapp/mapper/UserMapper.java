package com.miniproject.bankingapp.mapper;

import com.miniproject.bankingapp.dto.UserDTO;
import com.miniproject.bankingapp.model.User;

public class UserMapper {
    public static UserDTO toUserDTO(User user) {
        UserDTO userDTO = new UserDTO();
        userDTO.setId(user.getId());
        userDTO.setFirstName(user.getFirstName());
        userDTO.setLastName(user.getLastName());
        userDTO.setAddress(user.getAddress());
        userDTO.setDistrict(user.getDistrict());
        userDTO.setState(user.getState());
        userDTO.setPincode(user.getPincode());
        userDTO.setGender(user.getGender());
        userDTO.setIdNumber(user.getIdNumber());
        userDTO.setAccount(user.getAccount());
        return userDTO;
    }
}