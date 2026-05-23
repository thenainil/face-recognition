package com.hr.face_recognition.service;

import com.hr.face_recognition.dto.OnboardingRequest;
import com.hr.face_recognition.entity.User;
import com.hr.face_recognition.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class OnboardingService {

    private final UserRepository userRepository;
    private final RekognitionService rekognitionService;

    // Saves the user to the database, then indexes each provided face image into the Rekognition
    // collection using the user's DB id as the external identifier for future lookups.
    @SuppressWarnings("null")
    public User onboardUser(OnboardingRequest request) {
        User user = userRepository.save(
                User.builder()
                        .name(request.getName())
                        .company(request.getCompany())
                        .license(request.getLicense())
                        .build()
        );

        for (byte[] image : request.getFaceImages()) {
            rekognitionService.indexFace(image, user.getId().toString());
        }

        return user;
    }
}