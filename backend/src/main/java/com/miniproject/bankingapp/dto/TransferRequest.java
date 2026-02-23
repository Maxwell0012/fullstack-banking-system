package com.miniproject.bankingapp.dto;

import lombok.Data;

@Data
public class TransferRequest {
    private Long toAccountId;
    private double amount;
}