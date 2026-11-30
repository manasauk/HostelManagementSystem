-- Hostel Management System database setup
-- Safe to run when hostel_students already exists: it will NOT delete or replace existing records.
CREATE DATABASE IF NOT EXISTS hostel_management;
USE hostel_management;

CREATE TABLE IF NOT EXISTS hostel_students (
    studentid INT NOT NULL AUTO_INCREMENT,
    admission_date DATE NOT NULL,
    fees_paid DECIMAL(38,2) NOT NULL,
    pending_fees DECIMAL(38,2) NOT NULL,
    room_number VARCHAR(255) NOT NULL,
    student_name VARCHAR(255) NOT NULL,
    total_fees DECIMAL(38,2) NOT NULL,
    PRIMARY KEY (studentid)
);

-- Check existing records after running the script.
SELECT * FROM hostel_students ORDER BY studentid;
