USE immanuel_teaches;

CREATE TABLE enquiries (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    full_name VARCHAR(100) NOT NULL,
    email_address VARCHAR(100) NOT NULL,
    phone_number VARCHAR(25),
    message TEXT NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    status ENUM('NEW', 'CONTACTED', 'IN_PROGRESS', 'CLOSED') DEFAULT 'NEW' NOT NULL
);