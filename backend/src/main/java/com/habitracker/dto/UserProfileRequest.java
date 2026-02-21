package com.habitracker.dto;

import jakarta.validation.constraints.Size;

public class UserProfileRequest {

    @Size(max = 255)
    private String displayName;

    public String getDisplayName() {
        return displayName;
    }

    public void setDisplayName(String displayName) {
        this.displayName = displayName;
    }
}
