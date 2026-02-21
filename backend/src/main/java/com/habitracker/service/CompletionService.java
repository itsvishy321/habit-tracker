package com.habitracker.service;

import com.habitracker.dto.CompletionResponse;
import com.habitracker.dto.ToggleCompletionResponse;
import com.habitracker.entity.Completion;
import com.habitracker.entity.Habit;
import com.habitracker.exception.ResourceNotFoundException;
import com.habitracker.repository.CompletionRepository;
import com.habitracker.repository.HabitRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class CompletionService {

    private final CompletionRepository completionRepository;
    private final HabitRepository habitRepository;

    public CompletionService(CompletionRepository completionRepository, HabitRepository habitRepository) {
        this.completionRepository = completionRepository;
        this.habitRepository = habitRepository;
    }

    @Transactional(readOnly = true)
    public List<CompletionResponse> findByHabitIdAndDateRange(Long habitId, LocalDate from, LocalDate to) {
        if (!habitRepository.existsById(habitId)) {
            throw new ResourceNotFoundException("Habit", habitId);
        }
        return completionRepository.findByHabitIdAndDateBetween(habitId, from, to).stream()
            .map(this::toResponse)
            .collect(Collectors.toList());
    }

    @Transactional
    public ToggleCompletionResponse toggle(Long habitId, LocalDate date) {
        Habit habit = habitRepository.findById(habitId)
            .orElseThrow(() -> new ResourceNotFoundException("Habit", habitId));

        var existing = completionRepository.findByHabitIdAndDate(habitId, date);
        if (existing.isPresent()) {
            completionRepository.delete(existing.get());
            return new ToggleCompletionResponse(false, null);
        }
        Completion c = new Completion();
        c.setHabit(habit);
        c.setDate(date);
        c.setCompletedAt(Instant.now());
        return new ToggleCompletionResponse(true, toResponse(completionRepository.save(c)));
    }

    /** Returns the completion if it was created; null if it was removed (unchecked). */
    @Transactional
    public CompletionResponse setCompleted(Long habitId, LocalDate date, boolean completed) {
        Habit habit = habitRepository.findById(habitId)
            .orElseThrow(() -> new ResourceNotFoundException("Habit", habitId));

        var existing = completionRepository.findByHabitIdAndDate(habitId, date);
        if (completed) {
            if (existing.isPresent()) {
                return toResponse(existing.get());
            }
            Completion c = new Completion();
            c.setHabit(habit);
            c.setDate(date);
            c.setCompletedAt(Instant.now());
            return toResponse(completionRepository.save(c));
        } else {
            existing.ifPresent(completionRepository::delete);
            return null;
        }
    }

    @Transactional
    public void delete(Long habitId, LocalDate date) {
        if (!habitRepository.existsById(habitId)) {
            throw new ResourceNotFoundException("Habit", habitId);
        }
        completionRepository.deleteByHabitIdAndDate(habitId, date);
    }

    public boolean isCompleted(Long habitId, LocalDate date) {
        return completionRepository.existsByHabitIdAndDate(habitId, date);
    }

    private CompletionResponse toResponse(Completion c) {
        return new CompletionResponse(
            c.getId(),
            c.getHabit().getId(),
            c.getDate(),
            c.getCompletedAt()
        );
    }
}
