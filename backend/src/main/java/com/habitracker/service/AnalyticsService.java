package com.habitracker.service;

import com.habitracker.dto.AnalyticsResponse;
import com.habitracker.entity.Habit;
import com.habitracker.repository.CompletionRepository;
import com.habitracker.repository.HabitRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.*;
import java.util.stream.Collectors;
import java.util.stream.LongStream;

@Service
public class AnalyticsService {

    private final HabitRepository habitRepository;
    private final CompletionRepository completionRepository;

    public AnalyticsService(HabitRepository habitRepository, CompletionRepository completionRepository) {
        this.habitRepository = habitRepository;
        this.completionRepository = completionRepository;
    }

    @Transactional(readOnly = true)
    public AnalyticsResponse getAnalytics(String period, LocalDate from, LocalDate to) {
        if (from == null) from = LocalDate.now();
        if (to == null) to = from;
        if (from.isAfter(to)) {
            LocalDate t = from;
            from = to;
            to = t;
        }

        List<Habit> habits = habitRepository.findAllByOrderByCreatedAtAsc();
        List<Long> habitIds = habits.stream().map(Habit::getId).collect(Collectors.toList());

        int totalHabits = habits.size();
        var completionsInRange = habitIds.isEmpty() ? List.<com.habitracker.entity.Completion>of()
            : completionRepository.findByHabitIdsAndDateBetween(habitIds, from, to);

        int totalCompletions = completionsInRange.size();
        long daysInRange = ChronoUnit.DAYS.between(from, to) + 1;
        int possible = (int) (totalHabits * daysInRange);
        double completionRate = possible == 0 ? 0.0 : (double) totalCompletions / possible * 100;

        List<AnalyticsResponse.HabitMetricDto> habitMetrics = new ArrayList<>();
        for (Habit h : habits) {
            int count = (int) completionsInRange.stream().filter(c -> c.getHabit().getId().equals(h.getId())).count();
            int possibleForHabit = (int) daysInRange;
            double rate = possibleForHabit == 0 ? 0.0 : (double) count / possibleForHabit * 100;
            var dto = new AnalyticsResponse.HabitMetricDto();
            dto.setHabitId(h.getId());
            dto.setHabitName(h.getName());
            dto.setCompletions(count);
            dto.setPossible(possibleForHabit);
            dto.setRate(rate);
            habitMetrics.add(dto);
        }

        List<AnalyticsResponse.TimeSeriesPointDto> timeSeries = buildTimeSeries(period, from, to, completionsInRange);

        AnalyticsResponse response = new AnalyticsResponse();
        response.setPeriod(period != null ? period : "custom");
        response.setFrom(from);
        response.setTo(to);
        response.setTotalHabits(totalHabits);
        response.setTotalCompletions(totalCompletions);
        response.setCompletionRate(Math.round(completionRate * 100) / 100.0);
        response.setHabitMetrics(habitMetrics);
        response.setTimeSeries(timeSeries);
        return response;
    }

    private List<AnalyticsResponse.TimeSeriesPointDto> buildTimeSeries(
        String period,
        LocalDate from,
        LocalDate to,
        List<com.habitracker.entity.Completion> completions
    ) {
        Map<String, Long> buckets = new LinkedHashMap<>();
        LongStream.rangeClosed(0, ChronoUnit.DAYS.between(from, to))
            .mapToObj(from::plusDays)
            .forEach(d -> buckets.put(d.toString(), 0L));
        completions.forEach(c -> {
            if (!c.getDate().isBefore(from) && !c.getDate().isAfter(to)) {
                buckets.merge(c.getDate().toString(), 1L, Long::sum);
            }
        });
        return buckets.entrySet().stream()
            .map(e -> new AnalyticsResponse.TimeSeriesPointDto(e.getKey(), e.getValue()))
            .collect(Collectors.toList());
    }
}
