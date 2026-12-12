package com.immanuelteaches.faq;

import com.immanuelteaches.faq.*;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

@Service
public class FaqService implements FaqRecords {
    private final FaqRepository faqRepository;

    public FaqService(FaqRepository faqRepository) {
        this.faqRepository = faqRepository;
    }

    @Override
    public List<FaqResponseDTO> getAllRecords() {
        return faqRepository.findAll()
                .stream()
                .map(entity -> new FaqResponseDTO(
                        entity.getId(),
                        entity.getQuestion(),
                        entity.getAnswer()))
                .collect(Collectors.toList());
    }
}
