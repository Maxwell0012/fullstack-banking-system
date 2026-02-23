package com.miniproject.bankingapp.dto;

import com.miniproject.bankingapp.model.Account;
import lombok.Data;

@Data
public class UserDTO {
    private Long id;
    private String firstName;
    private String lastName;
    private String address;
    private String district;
    private String state;
    private String pincode;
    private String gender;
    private String idNumber;
    private Account account;
}