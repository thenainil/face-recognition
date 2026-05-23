package com.hr.face_recognition.controller;

import com.hr.face_recognition.dto.OnboardingRequest;
import com.hr.face_recognition.entity.User;
import com.hr.face_recognition.service.OnboardingService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api/onboarding")
@RequiredArgsConstructor
public class OnboardingController {

    private final OnboardingService onboardingService;

    @PostMapping(consumes = "multipart/form-data")
    public ResponseEntity<User> onboardUser(
            @RequestParam String name,
            @RequestParam String company,
            @RequestParam String license,
            @RequestParam List<MultipartFile> faceImages
    ) throws IOException {

        List<byte[]> imageBytes = new ArrayList<>();
        for (MultipartFile file : faceImages) {
            imageBytes.add(file.getBytes());
        }

        OnboardingRequest request = new OnboardingRequest();
        request.setName(name);
        request.setCompany(company);
        request.setLicense(license);
        request.setFaceImages(imageBytes);

        User user = onboardingService.onboardUser(request);
        return ResponseEntity.ok(user);
    }
}
