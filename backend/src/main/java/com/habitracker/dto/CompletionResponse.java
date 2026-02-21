package com.habitracker.dto;

import java.time.Instant;
import java.time.LocalDate;

public class CompletionResponse {

    private Long id;
    private Long habitId;
    private LocalDate date;
    private Instant completedAt;

    public CompletionResponse() {
    }

    public CompletionResponse(Long id, Long habitId, LocalDate date, Instant completedAt) {
        this.id = id;
        this.habitId = habitId;
        this.date = date;
        this.completedAt = completedAt;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getHabitId() {
        return habitId;
    }

    public void setHabitId(Long habitId) {
        this.habitId = habitId;
    }

    public LocalDate getDate() {
        return date;
    }

    public void setDate(LocalDate date) {
        this.date = date;
    }

    public Instant getCompletedAt() {
        return completedAt;
    }

    public void setCompletedAt(Instant completedAt) {
        this.completedAt = completedAt;
    }
}
