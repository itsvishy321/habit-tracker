package com.habitracker.service;

import com.habitracker.dto.HabitResponse;
import com.habitracker.dto.WeekViewResponse;
import com.habitracker.repository.CompletionRepository;
import com.habitracker.repository.HabitRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class WeekService {

    private final HabitRepository habitRepository;
    private final HabitService habitService;
    private final CompletionRepository completionRepository;

    public WeekService(HabitRepository habitRepository, HabitService habitService, CompletionRepository completionRepository) {
        this.habitRepository = habitRepository;
        this.habitService = habitService;
        this.completionRepository = completionRepository;
    }

    /**
     * Returns the Monday of the ISO week containing the given date.
     */
    public static LocalDate mondayOfWeek(LocalDate date) {
        return date.with(DayOfWeek.MONDAY);
    }

    /**
     * Current week's Monday (ISO week).
     */
    public static LocalDate currentWeekMonday() {
        return mondayOfWeek(LocalDate.now());
    }

    @Transactional(readOnly = true)
    public WeekViewResponse getWeekView(LocalDate monday) {
        if (monday.getDayOfWeek() != DayOfWeek.MONDAY) {
            monday = mondayOfWeek(monday);
        }
        LocalDate sunday = monday.plusDays(6);

        List<HabitResponse> habits = habitService.findAll();
        List<Long> habitIds = habits.stream().map(HabitResponse::getId).collect(Collectors.toList());

        Map<Long, List<LocalDate>> completedDates = new HashMap<>();
        if (!habitIds.isEmpty()) {
            completionRepository.findByHabitIdsAndDateBetween(habitIds, monday, sunday)
                .forEach(c -> {
                    completedDates
                        .computeIfAbsent(c.getHabit().getId(), k -> new ArrayList<>())
                        .add(c.getDate());
                });
        }

        return new WeekViewResponse(monday, habits, completedDates);
    }

    @Transactional(readOnly = true)
    public WeekViewResponse getCurrentWeekView() {
        return getWeekView(currentWeekMonday());
    }
}
