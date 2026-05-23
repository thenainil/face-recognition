package com.hr.face_recognition.repository;

import com.hr.face_recognition.entity.Attendance;
import com.hr.face_recognition.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface AttendanceRepository extends JpaRepository<Attendance, UUID> {

    // Finds an open shift (no checkout yet) for the given user
    Optional<Attendance> findByUserAndCheckOutTimeIsNull(User user);
}
