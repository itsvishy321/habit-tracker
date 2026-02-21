package com.habitracker.dto;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

/**
 * Analytics for a period: overall metrics and per-habit or time-series data for charts.
 */
public class AnalyticsResponse {

    private String period;
    private LocalDate from;
    private LocalDate to;
    private int totalHabits;
    private int totalCompletions;
    private double completionRate;
    /** Per habit: completion count in the period */
    private List<HabitMetricDto> habitMetrics;
    /** For charts: label -> count (e.g. date string or week number -> completions) */
    private List<TimeSeriesPointDto> timeSeries;

    public AnalyticsResponse() {
    }

    public String getPeriod() {
        return period;
    }

    public void setPeriod(String period) {
        this.period = period;
    }

    public LocalDate getFrom() {
        return from;
    }

    public void setFrom(LocalDate from) {
        this.from = from;
    }

    public LocalDate getTo() {
        return to;
    }

    public void setTo(LocalDate to) {
        this.to = to;
    }

    public int getTotalHabits() {
        return totalHabits;
    }

    public void setTotalHabits(int totalHabits) {
        this.totalHabits = totalHabits;
    }

    public int getTotalCompletions() {
        return totalCompletions;
    }

    public void setTotalCompletions(int totalCompletions) {
        this.totalCompletions = totalCompletions;
    }

    public double getCompletionRate() {
        return completionRate;
    }

    public void setCompletionRate(double completionRate) {
        this.completionRate = completionRate;
    }

    public List<HabitMetricDto> getHabitMetrics() {
        return habitMetrics;
    }

    public void setHabitMetrics(List<HabitMetricDto> habitMetrics) {
        this.habitMetrics = habitMetrics;
    }

    public List<TimeSeriesPointDto> getTimeSeries() {
        return timeSeries;
    }

    public void setTimeSeries(List<TimeSeriesPointDto> timeSeries) {
        this.timeSeries = timeSeries;
    }

    public static class HabitMetricDto {
        private Long habitId;
        private String habitName;
        private int completions;
        private int possible;  // e.g. days in period
        private double rate;

        public Long getHabitId() { return habitId; }
        public void setHabitId(Long habitId) { this.habitId = habitId; }
        public String getHabitName() { return habitName; }
        public void setHabitName(String habitName) { this.habitName = habitName; }
        public int getCompletions() { return completions; }
        public void setCompletions(int completions) { this.completions = completions; }
        public int getPossible() { return possible; }
        public void setPossible(int possible) { this.possible = possible; }
        public double getRate() { return rate; }
        public void setRate(double rate) { this.rate = rate; }
    }

    public static class TimeSeriesPointDto {
        private String label;
        private long count;

        public TimeSeriesPointDto(String label, long count) {
            this.label = label;
            this.count = count;
        }

        public String getLabel() { return label; }
        public void setLabel(String label) { this.label = label; }
        public long getCount() { return count; }
        public void setCount(long count) { this.count = count; }
    }
}
