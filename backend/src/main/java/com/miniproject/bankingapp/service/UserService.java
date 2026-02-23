package com.miniproject.bankingapp.service;

import com.miniproject.bankingapp.model.Account;
import com.miniproject.bankingapp.model.User;
import com.miniproject.bankingapp.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional
    public User registerUser(User user) {
        // Encode the password before saving
        user.setPassword(passwordEncoder.encode(user.getPassword()));

        // Create a new bank account for the user with 0 balance
        Account newAccount = new Account();
        newAccount.setAccountHolderName(user.getFirstName() + " " + user.getLastName());
        newAccount.setBalance(0.0);

        // Link the account to the user
        user.setAccount(newAccount);

        // Save the new user (and the new account thanks to cascading)
        return userRepository.save(user);
    }
}