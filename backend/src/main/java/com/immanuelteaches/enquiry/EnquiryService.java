package com.immanuelteaches.enquiry;

import com.immanuelteaches.email.EmailNotificationService;

import org.springframework.stereotype.Service;

@Service
public class EnquiryService {
    private final EnquiryRepository enquiryRepository;
    private final EmailNotificationService emailNotificationService;

    public EnquiryService(EnquiryRepository enquiryRepository, EmailNotificationService emailNotificationService) {
        this.enquiryRepository = enquiryRepository;
        this.emailNotificationService = emailNotificationService;
    }

    public EnquiryResponseDTO submitEnquiry(EnquiryRequestDTO request) {
        Enquiry enquiry = new Enquiry();
        enquiry.setFullName(request.fullName().trim());
        enquiry.setEmailAddress(request.emailAddress().trim());
        enquiry.setPhoneNumber(
                request.phoneNumber() == null || request.phoneNumber().isBlank()
                        ? null
                        : request.phoneNumber().trim());
        enquiry.setMessage(request.message().trim());
        enquiry.setStatus(Enquiry.EnquiryStatus.NEW);

        Enquiry savedEnquiry = enquiryRepository.save(enquiry);
        emailNotificationService.notifyNewEnquiry(savedEnquiry);

        return new EnquiryResponseDTO(
                savedEnquiry.getId(),
                "Thank you for your enquiry. We will get back to you soon.");
    }

}
