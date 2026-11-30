# Hostel Management System
Spring Boot REST API + MySQL + HTML/Bootstrap/JavaScript frontend.

## Features
- Dashboard with total students, occupied rooms and pending fees.
- Room Occupants: list students and filter by room number.
- Add Fees: add student and fee details; pending fees are calculated automatically.
- Pending Fees: show students with outstanding balances.
- Student Details: view, edit and delete records.
- Update Student: enter Student ID, load all existing details, edit and save.
- Delete Student: enter Student ID, review the record and confirm deletion.
- Reports: Fees Paid Students (pending balance is zero), Fees Unpaid Students (pending balance greater than zero), and Rooms Allocated (students ordered by room).

## Important database note
This version is mapped to the existing `hostel_management.hostel_students` table, which uses the columns `studentid`, `student_name`, `room_number`, `admission_date`, `total_fees`, `fees_paid`, and `pending_fees`. It does not require separate tables for update, delete or reports. Existing rows are preserved.

## Setup
1. Keep your existing MySQL database and its `hostel_students` table. Do not drop it.
2. Optional SQL check/setup: open MySQL Command Line Client and run the commands in `database/hostel_management.sql`. The `CREATE TABLE IF NOT EXISTS` statement will not replace an existing table or delete its rows.
3. Open `src/main/resources/application.properties` and replace `CHANGE_THIS_TO_YOUR_MYSQL_PASSWORD` with the password you use to log in to MySQL. Keep username `root` if that is your MySQL username.
4. In Eclipse: File > Import > Maven > Existing Maven Projects; select the extracted project folder; Finish and wait for dependencies to download.
5. Run `com.hostel.HostelManagementApplication` as Java Application.
6. Wait for `Tomcat started on port 8080` in the Eclipse Console.
7. Open `http://localhost:8080`.

Java 17+ and MySQL 8.0 required. Maven downloads dependencies on first run.

## REST API
- GET/POST `/api/v1/hostel-students`
- GET/PUT/DELETE `/api/v1/hostel-students/{id}`
- GET `/api/v1/hostel-students/room?roomNo=A-101`
- GET `/api/v1/hostel-students/pending`
- GET `/api/v1/hostel-students/search?name=Anu`
- GET `/api/v1/hostel-students/reports/paid`
- GET `/api/v1/hostel-students/reports/unpaid`
- GET `/api/v1/hostel-students/reports/rooms`

If localhost refuses to connect, check the Eclipse Console for the first `Caused by` message and confirm MySQL is running and the password in `application.properties` is correct.
