package com.habitracker.dto;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

/**
 * Response for the week view: list of habits and which dates are completed.
 * monday is the Monday of the week (ISO week start).
 * completedDates maps habitId -> list of dates (within the week) that are completed.
 */
public class WeekViewResponse {

    private LocalDate monday;
    private List<HabitResponse> habits;
    private Map<Long, List<LocalDate>> completedDates;

    public WeekViewResponse() {
    }

    public WeekViewResponse(LocalDate monday, List<HabitResponse> habits, Map<Long, List<LocalDate>> completedDates) {
        this.monday = monday;
        this.habits = habits;
        this.completedDates = completedDates;
    }

    public LocalDate getMonday() {
        return monday;
    }

    public void setMonday(LocalDate monday) {
        this.monday = monday;
    }

    public List<HabitResponse> getHabits() {
        return habits;
    }

    public void setHabits(List<HabitResponse> habits) {
        this.habits = habits;
    }

    public Map<Long, List<LocalDate>> getCompletedDates() {
        return completedDates;
    }

    public void setCompletedDates(Map<Long, List<LocalDate>> completedDates) {
        this.completedDates = completedDates;
    }
}
