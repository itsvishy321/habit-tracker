package com.habitracker.controller;

import com.habitracker.dto.UserProfileRequest;
import com.habitracker.dto.UserProfileResponse;
import com.habitracker.service.UserProfileService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/user")
public class UserProfileController {

    private final UserProfileService userProfileService;

    public UserProfileController(UserProfileService userProfileService) {
        this.userProfileService = userProfileService;
    }

    @GetMapping("/profile")
    public UserProfileResponse get() {
        return userProfileService.get();
    }

    @PutMapping("/profile")
    public UserProfileResponse update(@Valid @RequestBody UserProfileRequest request) {
        return userProfileService.update(request);
    }
}
