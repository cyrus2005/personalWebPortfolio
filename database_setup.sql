-- Create database for contact form submissions
-- Run this in cPanel SQL or phpMyAdmin

CREATE TABLE IF NOT EXISTS contact_submissions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    company VARCHAR(255),
    budget VARCHAR(50),
    timeline VARCHAR(50),
    message TEXT NOT NULL,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    ip_address VARCHAR(45),
    user_agent TEXT,
    status ENUM('new', 'read', 'replied', 'closed') DEFAULT 'new'
);

-- Create index for better performance
CREATE INDEX idx_email ON contact_submissions(email);
CREATE INDEX idx_submitted_at ON contact_submissions(submitted_at);
CREATE INDEX idx_status ON contact_submissions(status);

-- Insert a test record (optional)
INSERT INTO contact_submissions (name, email, company, budget, timeline, message, ip_address) 
VALUES ('Test User', 'test@example.com', 'Test Company', '500-750', '1-2 weeks', 'This is a test submission', '127.0.0.1');
