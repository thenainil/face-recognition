package com.hr.face_recognition.service;

import com.hr.face_recognition.dto.CheckInRequest;
import com.hr.face_recognition.dto.CheckOutRequest;
import com.hr.face_recognition.entity.Attendance;
import com.hr.face_recognition.entity.User;
import com.hr.face_recognition.repository.AttendanceRepository;
import com.hr.face_recognition.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class AttendanceService {

    private final AttendanceRepository attendanceRepository;
    private final UserRepository userRepository;
    private final RekognitionService rekognitionService;

    // Identifies the user from the face image, then opens a new attendance record
    // for the given location. Throws if face is unrecognized or user already has an open shift.
    @SuppressWarnings("null")
    public Attendance checkIn(CheckInRequest request) {
        User user = resolveUser(request.getFaceImage());

        attendanceRepository.findByUserAndCheckOutTimeIsNull(user).ifPresent(open -> {
            throw new IllegalStateException("User already has an open shift at: " + open.getLocation());
        });

        return attendanceRepository.save(
                Attendance.builder()
                        .user(user)
                        .location(request.getLocation())
                        .checkInTime(LocalDateTime.now())
                        .build()
        );
    }

    // Identifies the user from the face image, validates they are checking out from the same location,
    // records attestation, sets checkout time, and calculates total minutes worked.
    public Attendance checkOut(CheckOutRequest request) {
        User user = resolveUser(request.getFaceImage());

        Attendance attendance = attendanceRepository.findByUserAndCheckOutTimeIsNull(user)
                .orElseThrow(() -> new IllegalStateException("No open shift found for user"));

        if (!attendance.getLocation().equalsIgnoreCase(request.getLocation())) {
            throw new IllegalStateException(
                    "Checkout location does not match check-in location: " + attendance.getLocation()
            );
        }

        LocalDateTime checkOutTime = LocalDateTime.now();
        long minutesWorked = ChronoUnit.MINUTES.between(attendance.getCheckInTime(), checkOutTime);

        attendance.setCheckOutTime(checkOutTime);
        attendance.setMinutesWorked(minutesWorked);
        attendance.setAttested(Boolean.TRUE.equals(request.getAttested()));

        return attendanceRepository.save(attendance);
    }

    @SuppressWarnings("null")
    private User resolveUser(byte[] faceImage) {
        String userId = rekognitionService.identifyFace(faceImage);
        if (userId == null) {
            throw new IllegalArgumentException("Face not recognized");
        }
        return userRepository.findById(UUID.fromString(userId))
                .orElseThrow(() -> new IllegalArgumentException("User not found for recognized face"));
    }
}
