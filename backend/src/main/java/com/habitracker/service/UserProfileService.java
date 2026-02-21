package com.habitracker.service;

import com.habitracker.dto.UserProfileRequest;
import com.habitracker.dto.UserProfileResponse;
import com.habitracker.entity.UserProfile;
import com.habitracker.exception.ResourceNotFoundException;
import com.habitracker.repository.UserProfileRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UserProfileService {

    private static final long SINGLE_USER_PROFILE_ID = 1L;

    private final UserProfileRepository userProfileRepository;

    public UserProfileService(UserProfileRepository userProfileRepository) {
        this.userProfileRepository = userProfileRepository;
    }

    @Transactional(readOnly = true)
    public UserProfileResponse get() {
        UserProfile profile = userProfileRepository.findById(SINGLE_USER_PROFILE_ID)
            .orElseThrow(() -> new ResourceNotFoundException("UserProfile", SINGLE_USER_PROFILE_ID));
        return new UserProfileResponse(profile.getDisplayName());
    }

    @Transactional
    public UserProfileResponse update(UserProfileRequest request) {
        UserProfile profile = userProfileRepository.findById(SINGLE_USER_PROFILE_ID)
            .orElseThrow(() -> new ResourceNotFoundException("UserProfile", SINGLE_USER_PROFILE_ID));
        String name = request.getDisplayName();
        profile.setDisplayName(name != null ? name.trim() : null);
        profile = userProfileRepository.save(profile);
        return new UserProfileResponse(profile.getDisplayName());
    }
}
