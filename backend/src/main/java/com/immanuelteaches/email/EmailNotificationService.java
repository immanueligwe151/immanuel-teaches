package com.immanuelteaches.email;

import com.immanuelteaches.enquiry.Enquiry;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;

import java.util.List;
import java.util.Map;

@Service
public class EmailNotificationService {
    private static final Logger logger = LoggerFactory.getLogger(EmailNotificationService.class);

    private final RestClient restClient = RestClient.create();

    @Value("${resend.api-key:}")
    private String apiKey;

    @Value("${resend.from-email:}")
    private String fromEmail;

    @Value("#{'${resend.to-email:}'.split(',')}")
    private List<String> toEmails;

    public void notifyNewEnquiry(Enquiry enquiry) {
        if (apiKey.isBlank() || fromEmail.isBlank() || toEmails.isEmpty() || toEmails.get(0).isBlank()) {
            logger.warn("Email notification is not configured.");
        }

        String emailBody = """
                <h1>New Enquiry Received</h1>
                <p>You have received a new enquiry from the website. Below are the details:</p>
                <span>
                    <h3>Full name:</h3>
                    <p>%s</p>
                </span>

                <span>
                    <h3>Email:</h3>
                    <p>%s</p>
                </span>

                <span>
                    <h3>Phone:</h3>
                    <p>%s</p>
                </span>

                <h2>Message:</h2>
                <p>%s</p>""".formatted(
                enquiry.getFullName(),
                enquiry.getEmailAddress(),
                enquiry.getPhoneNumber() == null
                        ? "Not provided"
                        : enquiry.getPhoneNumber(),
                enquiry.getMessage());

        try {
            restClient.post()
                    .uri("https://api.resend.com/emails")
                    .header("Authorization", "Bearer " + apiKey)
                    .contentType(MediaType.APPLICATION_JSON)
                    .body(Map.of(
                            "from", fromEmail,
                            "to", toEmails,
                            "subject", "New Enquiry From " + enquiry.getFullName(),
                            "html", emailBody))
                    .retrieve()
                    .toBodilessEntity();
        } catch (RestClientException e) {
            logger.error("Failed to send email notification", e);
        }
    }

}
