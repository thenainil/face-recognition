package com.hr.face_recognition.controller;

import com.hr.face_recognition.dto.CheckInRequest;
import com.hr.face_recognition.dto.CheckOutRequest;
import com.hr.face_recognition.entity.Attendance;
import com.hr.face_recognition.service.AttendanceService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;

@RestController
@RequestMapping("/api/attendance")
@RequiredArgsConstructor
public class AttendanceController {

    private final AttendanceService attendanceService;

    @PostMapping(value = "/check-in", consumes = "multipart/form-data")
    public ResponseEntity<Attendance> checkIn(
            @RequestParam MultipartFile faceImage,
            @RequestParam String location
    ) throws IOException {
        CheckInRequest request = new CheckInRequest();
        request.setFaceImage(faceImage.getBytes());
        request.setLocation(location);
        return ResponseEntity.ok(attendanceService.checkIn(request));
    }

    @PostMapping(value = "/check-out", consumes = "multipart/form-data")
    public ResponseEntity<Attendance> checkOut(
            @RequestParam MultipartFile faceImage,
            @RequestParam String location,
            @RequestParam Boolean attested
    ) throws IOException {
        CheckOutRequest request = new CheckOutRequest();
        request.setFaceImage(faceImage.getBytes());
        request.setLocation(location);
        request.setAttested(attested);
        return ResponseEntity.ok(attendanceService.checkOut(request));
    }
}
