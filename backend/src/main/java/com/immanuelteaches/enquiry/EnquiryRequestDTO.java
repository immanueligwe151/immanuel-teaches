package com.immanuelteaches.enquiry;

import jakarta.validation.constraints.*;

public record EnquiryRequestDTO(
                @NotBlank(message = "Full name is required") @Size(max = 100) String fullName,

                @NotBlank(message = "Please enter your email address") @Email(message = "Please enter a valid email address") @Size(max = 100) String emailAddress,

                @Size(max = 25) String phoneNumber,

                @NotBlank(message = "Please enter your enquiry message") String message

) {

}