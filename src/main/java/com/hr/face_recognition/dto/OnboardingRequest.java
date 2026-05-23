package com.hr.face_recognition.dto;

import lombok.Data;

import java.util.List;

@Data
public class OnboardingRequest {
    private String name;
    private String company;
    private String license;
    private List<byte[]> faceImages;
}
