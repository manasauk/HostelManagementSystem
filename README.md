# Hostel Management System

**Java Spring Boot REST API with MySQL Database and HTML, Bootstrap, and JavaScript Frontend.**

## Features

- Dashboard displaying total students, occupied rooms, and pending fees.
- Room Occupants: View students and filter them by room number.
- Add Fees: Add student details and fee information. Pending fees are calculated automatically.
- Pending Fees: Display students with outstanding fee balances.
- Student Details: View, update, and delete student records.
- Update Student: Enter Student ID to load existing details, edit them, and save changes.
- Delete Student: Enter Student ID, review student details, and confirm deletion.
- Reports:
  - Fees Paid Students
  - Fees Unpaid Students
  - Rooms Allocated

## Database Information

This project uses the existing MySQL database `hostel_management` and its `hostel_students` table.

The table contains the following columns:

- studentid
- student_name
- room_number
- admission_date
- total_fees
- fees_paid
- pending_fees

Existing student records are preserved. Separate tables are not required for update, delete, or reports.

## Technologies Used

- Java
- Spring Boot
- Spring Data JPA
- MySQL
- HTML
- CSS
- Bootstrap
- JavaScript
- Maven
- Eclipse IDE

## Project Setup

1. Make sure MySQL is running.
2. Keep your existing `hostel_management` database and `hostel_students` table.
3. Open `src/main/resources/application.properties`.
4. Configure your MySQL username and password.
5. Open Eclipse IDE.
6. Select File → Import → Maven → Existing Maven Projects.
7. Select the project folder and click Finish.
8. Wait for Maven dependencies to download.
9. Run `HostelManagementApplication.java` as a Java Application.
10. Wait until Tomcat starts on port 8080.
11. Open your browser and visit:

`http://localhost:8080`

## REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/hostel-students` | Get all students |
| POST | `/api/v1/hostel-students` | Add a student |
| GET | `/api/v1/hostel-students/{id}` | Get student by ID |
| PUT | `/api/v1/hostel-students/{id}` | Update student |
| DELETE | `/api/v1/hostel-students/{id}` | Delete student |
| GET | `/api/v1/hostel-students/room?roomNo=A-101` | Filter by room |
| GET | `/api/v1/hostel-students/pending` | View pending fees |
| GET | `/api/v1/hostel-students/search?name=Anu` | Search students |
| GET | `/api/v1/hostel-students/reports/paid` | Paid students report |
| GET | `/api/v1/hostel-students/reports/unpaid` | Unpaid students report |
| GET | `/api/v1/hostel-students/reports/rooms` | Room allocation report |

## Requirements

- Java 17 or above
- MySQL 8.0
- Eclipse IDE
- Maven

## Troubleshooting

If localhost refuses to connect:

- Check whether MySQL is running.
- Verify the database username and password in `application.properties`.
- Check the Eclipse Console for errors.
- Make sure the application starts successfully on port 8080.

---

**Project: Hostel Management System**  
**Developed using Java Spring Boot and MySQL.**