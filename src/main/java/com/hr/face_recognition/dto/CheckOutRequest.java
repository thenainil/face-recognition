package com.hr.face_recognition.dto;

import lombok.Data;

@Data
public class CheckOutRequest {
    private byte[] faceImage;
    private String location;
    private Boolean attested;
}
