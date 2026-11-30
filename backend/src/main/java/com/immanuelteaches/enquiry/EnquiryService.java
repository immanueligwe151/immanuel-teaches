package com.immanuelteaches.enquiry;

import org.springframework.stereotype.Service;

@Service
public class EnquiryService {
    private final EnquiryRepository enquiryRepository;

    public EnquiryService(EnquiryRepository enquiryRepository) {
        this.enquiryRepository = enquiryRepository;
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

        return new EnquiryResponseDTO(
                savedEnquiry.getId(),
                "Thank you for your enquiry. We will get back to you soon.");
    }

}
