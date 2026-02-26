package com.example.crud.service;

import com.example.crud.dto.WatchlistRequest;
import com.example.crud.dto.WatchlistResponse;
import com.example.crud.entity.User;
import com.example.crud.entity.Watchlist;
import com.example.crud.exception.ApiException;
import com.example.crud.repository.WatchlistRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class WatchlistService {

    private final WatchlistRepository watchlistRepository;
    private final AuthService authService;

    public WatchlistService(WatchlistRepository watchlistRepository, AuthService authService) {
        this.watchlistRepository = watchlistRepository;
        this.authService = authService;
    }

    private Long getCurrentUserId() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = authService.findUserByUsername(username);
        return user.getId();
    }

    public List<WatchlistResponse> getAllForCurrentUser() {
        Long userId = getCurrentUserId();
        return watchlistRepository.findByUserIdOrderByAddedAtDesc(userId)
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    public WatchlistResponse addSymbol(WatchlistRequest request) {
        Long userId = getCurrentUserId();
        User user = authService.findUserByUsername(
                SecurityContextHolder.getContext().getAuthentication().getName()
        );
        String symbol = request.getSymbol().trim().toUpperCase();
        if (watchlistRepository.existsByUserIdAndSymbol(userId, symbol)) {
            throw new ApiException("Symbol already in watchlist", HttpStatus.BAD_REQUEST);
        }
        Watchlist watchlist = new Watchlist();
        watchlist.setSymbol(symbol);
        watchlist.setUser(user);
        watchlist = watchlistRepository.save(watchlist);
        return toResponse(watchlist);
    }

    public WatchlistResponse getById(Long id) {
        Long userId = getCurrentUserId();
        Watchlist watchlist = watchlistRepository.findByIdAndUserId(id, userId)
                .orElseThrow(() -> new ApiException("Watchlist item not found", HttpStatus.NOT_FOUND));
        return toResponse(watchlist);
    }

    public void delete(Long id) {
        Long userId = getCurrentUserId();
        Watchlist watchlist = watchlistRepository.findByIdAndUserId(id, userId)
                .orElseThrow(() -> new ApiException("Watchlist item not found", HttpStatus.NOT_FOUND));
        watchlistRepository.delete(watchlist);
    }

    private WatchlistResponse toResponse(Watchlist w) {
        return new WatchlistResponse(w.getId(), w.getSymbol(), w.getUser().getId(), w.getAddedAt());
    }
}
