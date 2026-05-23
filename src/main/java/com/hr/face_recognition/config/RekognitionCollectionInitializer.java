package com.hr.face_recognition.config;

import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import software.amazon.awssdk.services.rekognition.RekognitionClient;
import software.amazon.awssdk.services.rekognition.model.CreateCollectionRequest;
import software.amazon.awssdk.services.rekognition.model.ResourceAlreadyExistsException;

@Slf4j
@Component
@RequiredArgsConstructor
public class RekognitionCollectionInitializer {

    private final RekognitionClient rekognitionClient;

    @Value("${aws.rekognition.collection-id}")
    private String collectionId;

    @PostConstruct
    public void initCollection() {
        try {
            rekognitionClient.createCollection(
                    CreateCollectionRequest.builder()
                            .collectionId(collectionId)
                            .build()
            );
            log.info("Rekognition collection created: {}", collectionId);
        } catch (ResourceAlreadyExistsException e) {
            log.info("Rekognition collection already exists: {}", collectionId);
        }
    }
}
