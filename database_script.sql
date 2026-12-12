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

CREATE TABLE faqs (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    question TEXT NOT NULL,
    answer TEXT NOT NULL
);

INSERT INTO faqs (question, answer) VALUES (
    "What subjects do you teach?",
    "I offer tutoring in Mathematics, Computer Science and KS3 Science, helping students develop a strong understanding of key concepts and improve their academic performance."
);

INSERT INTO faqs (question, answer) VALUES (
    "What academic levels do you cover?",
    "Tutoring is available for Mathematics and Computer Science up to A-Level, and Science up to KS3. Each lesson is tailored to each student's curriculum and academic requirements."
);

INSERT INTO faqs (question, answer) VALUES (
    "Where do your tutoring sessions take place?",
    "Lessons take place online using Google Meets. Sessions are interactive and include screen sharing, worked examples, practice questions and other learning resources."
);

INSERT INTO faqs (question, answer) VALUES (
    "Are lessons tailored to individual students?",
    "Absolutely! Every student has different learning needs, strengths and areas for improvement. I adapt my teaching approach and lesson content to suit each student's individual goals and learning pace."
);

INSERT INTO faqs (question, answer) VALUES (
    "Can you help with exam preparation?",
    "Yes! I help students prepare for GCSE and A-Level examinations through targeted revision, practice questions, exam techniques and additional support in challenging topics."
);

INSERT INTO faqs (question, answer) VALUES (
    "How do I arrange a tutoring session?",
    "Simply submit an enquiry using the contact form on my website. I'll get back to you to discuss your requirements, availability and the next steps."
);

INSERT INTO faqs (question, answer) VALUES (
    "How much do tutoring sessions cost?",
    "Tutoring rates depend on the academic level and session arrangements. Please get in touch for further information about pricing."
);

INSERT INTO faqs (question, answer) VALUES (
    "What equipment would I need for online lessons?",
    "You'll need a smartphone, tablet, laptop or computer with a stable internet connection, a microphone and ideally a webcam. A quiet space to study is also recommended."
);

INSERT INTO faqs (question, answer) VALUES (
    "Can I book regular weekly lessons?",
    "Yes! Regular lessons can be arranged to provide consistent support, reinforce learning and help students make steady progress throughout the academic year."
);

INSERT INTO faqs (question, answer) VALUES (
    "What if I need to cancel or reschedule a lesson?",
    "If you need to cancel or reschedule a lesson, please get in touch as early as possible so we can arrange an alternative time."
);