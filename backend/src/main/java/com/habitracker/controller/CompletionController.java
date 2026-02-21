package com.habitracker.controller;

import com.habitracker.dto.CompletionResponse;
import com.habitracker.dto.ToggleCompletionResponse;
import com.habitracker.service.CompletionService;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/habits/{habitId}/completions")
public class CompletionController {

    private final CompletionService completionService;

    public CompletionController(CompletionService completionService) {
        this.completionService = completionService;
    }

    @GetMapping
    public List<CompletionResponse> list(
        @PathVariable Long habitId,
        @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate from,
        @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate to
    ) {
        return completionService.findByHabitIdAndDateRange(habitId, from, to);
    }

    @PutMapping("/{date}")
    public ToggleCompletionResponse toggle(
        @PathVariable Long habitId,
        @PathVariable @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date
    ) {
        return completionService.toggle(habitId, date);
    }

    @DeleteMapping("/{date}")
    @ResponseStatus(org.springframework.http.HttpStatus.NO_CONTENT)
    public void delete(
        @PathVariable Long habitId,
        @PathVariable @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date
    ) {
        completionService.delete(habitId, date);
    }
}
