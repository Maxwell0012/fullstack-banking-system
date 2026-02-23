package com.miniproject.bankingapp.repository;

import com.miniproject.bankingapp.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User, Long> {
}