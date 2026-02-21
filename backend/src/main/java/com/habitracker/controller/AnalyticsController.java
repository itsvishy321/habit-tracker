package com.habitracker.controller;

import com.habitracker.dto.AnalyticsResponse;
import com.habitracker.service.AnalyticsService;
import com.habitracker.service.WeekService;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDate;
import java.time.temporal.TemporalAdjusters;

@RestController
@RequestMapping("/api/analytics")
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    public AnalyticsController(AnalyticsService analyticsService) {
        this.analyticsService = analyticsService;
    }

    @GetMapping
    public AnalyticsResponse getAnalytics(
        @RequestParam(defaultValue = "week") String period,
        @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate from,
        @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate to
    ) {
        if (from == null || to == null) {
            LocalDate today = LocalDate.now();
            switch (period.toLowerCase()) {
                case "month":
                    from = today.with(TemporalAdjusters.firstDayOfMonth());
                    to = today.with(TemporalAdjusters.lastDayOfMonth());
                    break;
                case "year":
                    from = today.with(TemporalAdjusters.firstDayOfYear());
                    to = today.with(TemporalAdjusters.lastDayOfYear());
                    break;
                case "week":
                default:
                    from = WeekService.mondayOfWeek(today);
                    to = from.plusDays(6);
                    break;
            }
        }
        return analyticsService.getAnalytics(period, from, to);
    }
}
