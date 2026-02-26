package com.example.crud.controller;

import com.example.crud.dto.WatchlistRequest;
import com.example.crud.dto.WatchlistResponse;
import com.example.crud.service.WatchlistService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/watchlist")
@PreAuthorize("isAuthenticated()")
public class WatchlistController {

    private final WatchlistService watchlistService;

    public WatchlistController(WatchlistService watchlistService) {
        this.watchlistService = watchlistService;
    }

    @GetMapping
    public ResponseEntity<List<WatchlistResponse>> getAll() {
        List<WatchlistResponse> list = watchlistService.getAllForCurrentUser();
        return ResponseEntity.ok(list);
    }

    @PostMapping
    public ResponseEntity<WatchlistResponse> add(@Valid @RequestBody WatchlistRequest request) {
        WatchlistResponse response = watchlistService.addSymbol(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping("/{id}")
    public ResponseEntity<WatchlistResponse> getById(@PathVariable Long id) {
        WatchlistResponse response = watchlistService.getById(id);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        watchlistService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
