package com.immanuelteaches.enquiry;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/enquiries")
@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
public class EnquiryController {
    private final EnquiryService enquiryService;

    public EnquiryController(EnquiryService enquiryService) {
        this.enquiryService = enquiryService;
    }

    @PostMapping
    public ResponseEntity<EnquiryResponseDTO> submitEnquiry(
            @Valid @RequestBody EnquiryRequestDTO request) {
        EnquiryResponseDTO response = enquiryService.submitEnquiry(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
}