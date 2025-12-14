package com.vinayak.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.vinayak.models.Book;
import com.vinayak.repository.BookRepositories;
import com.vinayak.responsewrapper.MyResponseWrapper;

@Service
public class BookServices {

    @Autowired
    private BookRepositories repo;

    @Autowired
    private MyResponseWrapper responseWrapper;

    public ResponseEntity<?> addBook(Book book) {
        Book saved = repo.save(book);
        return universalResponse("Book added successfully", saved, HttpStatus.OK);
    }

    public ResponseEntity<?> updateBook(Long id, Book book) {
        Book old = repo.findById(id).orElse(null);
        if (old == null) {
            return universalResponse("Book not found with id " + id, null, HttpStatus.NOT_FOUND);
        }

        old.setTitle(book.getTitle());
        old.setAuthor(book.getAuthor());
        old.setPrice(book.getPrice());

        Book updated = repo.save(old);
        return universalResponse("Book updated", updated, HttpStatus.OK);
    }

    public ResponseEntity<?> deleteBook(Long id) {
        if (!repo.existsById(id)) {
            return universalResponse("Book not found with id " + id, null, HttpStatus.NOT_FOUND);
        }

        repo.deleteById(id);
        return universalResponse("Book deleted", "ID = " + id, HttpStatus.OK);
    }

    public ResponseEntity<?> getAll() {
        List<Book> list = repo.findAll();
        if (list.isEmpty()) {
            return universalResponse("No books found", null, HttpStatus.NOT_FOUND);
        }
        // ✅ Changed from HttpStatus.FOUND (302) to OK (200)
        return universalResponse("Books found", list, HttpStatus.OK);
    }

    public ResponseEntity<?> getById(Long id) {
        Book book = repo.findById(id).orElse(null);
        if (book == null) {
            return universalResponse("Book not found with id " + id, null, HttpStatus.NOT_FOUND);
        }
        // ✅ Changed from HttpStatus.FOUND (302) to OK (200)
        return universalResponse("Book found", book, HttpStatus.OK);
    }

    private ResponseEntity<?> universalResponse(String message, Object data, HttpStatus status) {
        responseWrapper.setMessage(message);
        responseWrapper.setData(data);
        return new ResponseEntity<>(responseWrapper, status);
    }
}
