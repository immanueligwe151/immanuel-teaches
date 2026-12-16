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

        String emailNotificationBody = """
                <div style="margin: 0; padding: 40px 15px; background-color: #f4f6f8; font-family: Arial, Helvetica, sans-serif; color: #333333;">

                    <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 8px; overflow: hidden; border: 1px solid #e5e7eb;">
                        <div style="background-color: #1f2937; padding: 25px 30px;">
                            <h1 style="margin: 0; color: #ffffff; font-size: 22px; font-weight: 600;">
                                New Enquiry Received
                            </h1>
                        </div>

                        <div style="padding: 30px;">
                            <p style="margin: 0 0 25px; font-size: 15px; line-height: 1.6; color: #555555;">
                                You have received a new enquiry from the website. Below are the details:
                            </p>

                            <div style="margin-bottom: 25px;">
                                <div style="margin-bottom: 18px;">
                                    <p style="margin: 0 0 5px; font-size: 12px; font-weight: bold; text-transform: uppercase; letter-spacing: 0.8px; color: #888888;">
                                        Full Name
                                    </p>
                                    <p style="margin: 0; font-size: 15px; color: #222222;">
                                        %s
                                    </p>
                                </div>

                                <div style="margin-bottom: 18px;">
                                    <p style="margin: 0 0 5px; font-size: 12px; font-weight: bold; text-transform: uppercase; letter-spacing: 0.8px; color: #888888;">
                                        Email
                                    </p>
                                    <p style="margin: 0; font-size: 15px; color: #222222;">
                                        %s
                                    </p>
                                </div>

                                <div style="margin-bottom: 18px;">
                                    <p style="margin: 0 0 5px; font-size: 12px; font-weight: bold; text-transform: uppercase; letter-spacing: 0.8px; color: #888888;">
                                        Phone
                                    </p>
                                    <p style="margin: 0; font-size: 15px; color: #222222;">
                                        %s
                                    </p>
                                </div>
                            </div>

                            <div style="border-top: 1px solid #e5e7eb; padding-top: 22px;">
                                <h2 style="margin: 0 0 12px; font-size: 17px; font-weight: 600; color: #1f2937;">
                                    Message
                                </h2>

                                <div style="background-color: #f8fafc; border-left: 3px solid #64748b; padding: 15px; border-radius: 4px;">
                                    <p style="margin: 0; font-size: 15px; line-height: 1.7; color: #444444; white-space: pre-wrap;">
                                        %s
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div style="padding: 18px 30px; background-color: #f8fafc; border-top: 1px solid #e5e7eb;">
                            <p style="margin: 0; font-size: 12px; color: #999999; text-align: center;">
                                This is an automated notification sent from your website enquiry form.
                            </p>
                        </div>
                    </div>
                </div>"""
                .formatted(
                        enquiry.getFullName(),
                        enquiry.getEmailAddress(),
                        enquiry.getPhoneNumber() == null
                                ? "Not provided"
                                : enquiry.getPhoneNumber(),
                        enquiry.getMessage());

        String emailToVisitorBody = """

                <div style="margin: 0; padding: 40px 15px; background-color: #d9efff; font-family: Arial, Helvetica, sans-serif; color: #333333;">

                    <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 10px; overflow: hidden; border: 1px solid #c5e3f7;">

                        <div style="background-color: #062b67; padding: 35px 30px; text-align: center;">
                            <h1 style="margin: 0; color: #ffffff; font-size: 25px; font-weight: 600;">
                                Enquiry Received!
                            </h1>

                            <p style="margin: 10px 0 0; color: #d9efff; font-size: 14px;">
                                Thank you for getting in touch.
                            </p>
                        </div>

                        <div style="padding: 40px 35px;">
                            <h2 style="margin: 0 0 20px; color: #062b67; font-size: 21px; font-weight: 600;">
                                Hello %s,
                            </h2>

                            <p style="margin: 0 0 18px; font-size: 15px; line-height: 1.8; color: #444444;">
                                Thank you for taking the time to fill out the enquiry form! Your message has been succesfully received.
                            </p>

                            <p style="margin: 0 0 25px; font-size: 15px; line-height: 1.8; color: #444444;">
                                I'll review your enquiry and get back to you as soon as possible. In the meantime, there's nothing else you need to do.

                                I'm looking forward to speaking with you!
                            </p>

                            <p style="margin: 0; font-size: 15px; line-height: 1.7; color: #444444;">
                                Best regards,<br />
                                <strong style="color: #062b67;">Immanuel</strong>
                            </p>
                        </div>

                        <div style="background-color: #062b67; padding: 25px 30px; text-align: center;">
                            <img
                                src="https://i.postimg.cc/C1Q7PdND/Immanuel-Teaches-Math-and-Science-Waves.png"
                                alt="Immanuel Teaches Logo"
                                style="display: block; max-width: 250px; width: auto; height: auto; margin: 0 auto 15px;"
                            />

                            <p style="margin: 0; color: #d9efff; font-size: 13px; font-weight: 600;">
                                Immanuel Teaches
                            </p>

                            <p style="margin: 8px 0 0; color: #a9c9ed; font-size: 11px;">
                                Thank you for getting in touch.
                            </p>
                        </div>
                    </div>
                </div>
                        """
                .formatted(enquiry.getFullName());

        try {
            restClient.post()
                    .uri("https://api.resend.com/emails")
                    .header("Authorization", "Bearer " + apiKey)
                    .contentType(MediaType.APPLICATION_JSON)
                    .body(Map.of(
                            "from", fromEmail,
                            "to", toEmails,
                            "subject", "New Enquiry From " + enquiry.getFullName(),
                            "html", emailNotificationBody))
                    .retrieve()
                    .toBodilessEntity();

            restClient.post()
                    .uri("https://api.resend.com/emails")
                    .header("Authorization", "Bearer" + apiKey)
                    .contentType(MediaType.APPLICATION_JSON)
                    .body(Map.of(
                            "from", fromEmail,
                            "to", List.of(enquiry.getEmailAddress()),
                            "subject", "Thank you for your enquiry, " + enquiry.getFullName() + "!",
                            "html", emailToVisitorBody))
                    .retrieve()
                    .toBodilessEntity();

        } catch (RestClientException e) {
            logger.error("Failed to send email notification", e);
        }
    }

}
