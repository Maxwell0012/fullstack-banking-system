package com.miniproject.bankingapp.service;

import com.miniproject.bankingapp.exception.InsufficientFundsException;
import com.miniproject.bankingapp.model.Account;
import com.miniproject.bankingapp.repository.AccountRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AccountService {

    private final AccountRepository accountRepository;

    public AccountService(AccountRepository accountRepository) {
        this.accountRepository = accountRepository;
    }

    public Account createAccount(String accountHolderName, double initialBalance) {
        if (initialBalance < 0) {
            throw new IllegalArgumentException("Initial balance cannot be negative");
        }
        Account newAccount = new Account();
        newAccount.setAccountHolderName(accountHolderName);
        newAccount.setBalance(initialBalance);
        return accountRepository.save(newAccount);
    }

    public Account getAccountById(Long id) {
        return accountRepository
                .findById(id)
                .orElseThrow(() -> new RuntimeException("Account not found with id: " + id));
    }

    public Account deposit(Long id, double amount) {
        Account account = getAccountById(id);
        if (amount <= 0) {
            throw new IllegalArgumentException("Deposit amount must be positive");
        }
        double newBalance = account.getBalance() + amount;
        account.setBalance(newBalance);
        return accountRepository.save(account);
    }

    public Account withdraw(Long id, double amount) {
        Account account = getAccountById(id);
        if (amount <= 0) {
            throw new IllegalArgumentException("Withdraw amount must be positive");
        }
        if (account.getBalance() < amount) {
            throw new InsufficientFundsException("Insufficient funds");
        }
        double newBalance = account.getBalance() - amount;
        account.setBalance(newBalance);
        return accountRepository.save(account);
    }


    @Transactional
    public void transferFunds(Long fromAccountId, Long toAccountId, double amount) {
        withdraw(fromAccountId, amount);
        deposit(toAccountId, amount);
    }
}