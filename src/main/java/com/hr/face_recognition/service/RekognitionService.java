package com.hr.face_recognition.service;

import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import software.amazon.awssdk.core.SdkBytes;
import software.amazon.awssdk.services.rekognition.RekognitionClient;
import software.amazon.awssdk.services.rekognition.model.*;

@Service
@RequiredArgsConstructor
public class RekognitionService {

    private final RekognitionClient rekognitionClient;

    @Value("${aws.rekognition.collection-id}")
    private String collectionId;

    // Searches the Rekognition collection for a face matching the provided image.
    // Returns the userId (externalImageId) of the matched face, or null if no match above the 90% threshold.
    public String identifyFace(byte[] imageBytes) {
        SearchFacesByImageResponse response = rekognitionClient.searchFacesByImage(
                SearchFacesByImageRequest.builder()
                        .collectionId(collectionId)
                        .image(Image.builder()
                                .bytes(SdkBytes.fromByteArray(imageBytes))
                                .build())
                        .maxFaces(1)
                        .faceMatchThreshold(90f)
                        .build()
        );

        return response.faceMatches().stream()
                .findFirst()
                .map(match -> match.face().externalImageId())
                .orElse(null);
    }

    // Registers a user's face into the Rekognition collection, tagging it with their userId.
    // Returns the Rekognition-assigned faceId for the indexed face, or null if no face was detected.
    public String indexFace(byte[] imageBytes, String userId) {
        IndexFacesResponse response = rekognitionClient.indexFaces(
                IndexFacesRequest.builder()
                        .collectionId(collectionId)
                        .image(Image.builder()
                                .bytes(SdkBytes.fromByteArray(imageBytes))
                                .build())
                        .externalImageId(userId)
                        .maxFaces(1)
                        .build()
        );

        return response.faceRecords().stream()
                .findFirst()
                .map(record -> record.face().faceId())
                .orElse(null);
    }
}
