package com.habitracker.service;

import com.habitracker.dto.HabitRequest;
import com.habitracker.dto.HabitResponse;
import com.habitracker.entity.Habit;
import com.habitracker.exception.ResourceNotFoundException;
import com.habitracker.repository.HabitRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class HabitService {

    private final HabitRepository habitRepository;

    public HabitService(HabitRepository habitRepository) {
        this.habitRepository = habitRepository;
    }

    @Transactional(readOnly = true)
    public List<HabitResponse> findAll() {
        return habitRepository.findAllByOrderByCreatedAtAsc().stream()
            .map(this::toResponse)
            .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public HabitResponse findById(Long id) {
        Habit habit = habitRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Habit", id));
        return toResponse(habit);
    }

    @Transactional
    public HabitResponse create(HabitRequest request) {
        Habit habit = new Habit();
        habit.setName(request.getName().trim());
        habit = habitRepository.save(habit);
        return toResponse(habit);
    }

    @Transactional
    public HabitResponse update(Long id, HabitRequest request) {
        Habit habit = habitRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Habit", id));
        habit.setName(request.getName().trim());
        habit = habitRepository.save(habit);
        return toResponse(habit);
    }

    @Transactional
    public void deleteById(Long id) {
        if (!habitRepository.existsById(id)) {
            throw new ResourceNotFoundException("Habit", id);
        }
        habitRepository.deleteById(id);
    }

    public HabitResponse toResponse(Habit habit) {
        return new HabitResponse(
            habit.getId(),
            habit.getName(),
            habit.getCreatedAt()
        );
    }
}
