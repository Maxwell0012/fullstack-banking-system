package com.miniproject.bankingapp.controller;

import com.miniproject.bankingapp.dto.TransferRequest;
import com.miniproject.bankingapp.model.Account;
import com.miniproject.bankingapp.repository.AccountRepository;
import com.miniproject.bankingapp.service.AccountService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/transactions")
public class TransactionController {

    private final AccountService accountService;
    private final AccountRepository accountRepository;

    public TransactionController(AccountService accountService, AccountRepository accountRepository) {
        this.accountService = accountService;
        this.accountRepository = accountRepository;
    }

    @PostMapping("/transfer")
    public ResponseEntity<Void> transferFunds(@RequestBody TransferRequest transferRequest, Authentication authentication) {
        UserDetails userDetails = (UserDetails) authentication.getPrincipal();
        Long loggedInUserId = Long.parseLong(userDetails.getUsername());

        // Find the sender's account using their user ID
        Account fromAccount = accountRepository.findByUser_Id(loggedInUserId)
                .orElseThrow(() -> new RuntimeException("Sender account not found for user " + loggedInUserId));

        // Use the found account's ID for the transfer
        accountService.transferFunds(fromAccount.getId(), transferRequest.getToAccountId(), transferRequest.getAmount());

        return ResponseEntity.ok().build();
    }
}