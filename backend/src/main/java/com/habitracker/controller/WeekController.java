package com.habitracker.controller;

import com.habitracker.dto.WeekViewResponse;
import com.habitracker.service.WeekService;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDate;

@RestController
@RequestMapping("/api/week")
public class WeekController {

    private final WeekService weekService;

    public WeekController(WeekService weekService) {
        this.weekService = weekService;
    }

    @GetMapping("/current")
    public WeekViewResponse current() {
        return weekService.getCurrentWeekView();
    }

    @GetMapping
    public WeekViewResponse byMonday(
        @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate monday
    ) {
        if (monday == null) {
            return weekService.getCurrentWeekView();
        }
        return weekService.getWeekView(monday);
    }
}
