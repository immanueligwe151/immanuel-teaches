package com.immanuelteaches.faq;

import com.immanuelteaches.faq.*;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/faqs")
@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
public class FaqController {
    private final FaqService faqService;

    public FaqController(FaqService faqService) {
        this.faqService = faqService;
    }

    @GetMapping
    public ResponseEntity<List<FaqResponseDTO>> getAllRecords() {
        List<FaqResponseDTO> faqs = faqService.getAllRecords();

        return ResponseEntity.ok(faqs);
    }
}
