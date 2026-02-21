package com.habitracker.dto;

public class UserProfileResponse {

    private String displayName;

    public UserProfileResponse() {
    }

    public UserProfileResponse(String displayName) {
        this.displayName = displayName;
    }

    public String getDisplayName() {
        return displayName;
    }

    public void setDisplayName(String displayName) {
        this.displayName = displayName;
    }
}
