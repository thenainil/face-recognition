package com.hr.face_recognition.dto;

import lombok.Data;

@Data
public class CheckInRequest {
    private byte[] faceImage;
    private String location;
}
