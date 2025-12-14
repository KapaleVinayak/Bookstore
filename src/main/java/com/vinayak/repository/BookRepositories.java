package com.vinayak.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.vinayak.models.Book;

public interface BookRepositories extends JpaRepository<Book, Long>{



}
