📘 E-Health Card Management System

A full-stack application that digitizes healthcare records.
It enables Hospitals, Doctors, and Patients to securely manage medical profiles and records through a centralized digital health card system.

📌 Features
🔹 Hospital Module

Hospital registration & login

Add new patients

Auto-send patient credentials via email

View & manage all patients

View & approve doctors

Add medical records for patients

Upload files (PDF, Images)

🔹 Doctor Module

Doctor registration

Doctor approval workflow

Complete doctor profile

Create medical records

Upload attachments

View patients assigned to hospital

🔹 Patient Module

Patient login

View personal health card details

View all medical records

Download uploaded reports (PDF/Image)

🔹 General Features

JWT-based Authentication

Role-based Access Control (Hospital / Doctor / Patient)

File Upload Support

Email Notification for Account Creation

Responsive React UI

Secure REST APIs

🏗️ Tech Stack
Frontend

React.js

React Router

Axios

CSS

Backend

Spring Boot 3+

Spring Security (JWT)

Spring Data JPA

MySQL

JavaMail Sender

Multipart File Upload Support

📁 Project Structure
Backend (Spring Boot)
src/
├── controller/
├── service/
├── entity/
├── dto/
├── config/
├── repository/
├── security/

Frontend (React)
src/
├── pages/
├── components/
├── api/
├── styles/
└── App.js

⚙️ Setup Instructions
✅ Backend Setup

Clone the repository:

git clone https://github.com/your-repo/e-health-card.git
cd backend

Update application.properties:

spring.datasource.url=jdbc:mysql://localhost:3306/ehealth
spring.datasource.username=root
spring.datasource.password=yourpassword

file.upload-dir=uploads/
spring.mail.host=smtp.gmail.com
spring.mail.username=your-email@gmail.com
spring.mail.password=your-apppassword

Run the backend:

mvn spring-boot:run

API will run at:

http://localhost:8080

✅ Frontend Setup

Navigate to frontend:

cd frontend

Install dependencies:

npm install

Start the app:

npm start

Runs at:

http://localhost:3000

🔐 Authentication Flow (JWT)

User logs in → receives JWT token

Token stored in browser

Every API request includes token in headers

Backend verifies token & checks role

Restricted routes based on:

ROLE_HOSPITAL

ROLE_DOCTOR

ROLE_PATIENT

📄 Database Tables
User
Field Description
id Primary Key
email Login email
password BCrypt encrypted
roles Hospital/Doctor/Patient
Patient
Field Description
healthId Unique ID
age / gender / bloodGroup Health info
allergies / diseases Medical history
Doctor
Field Description
specialization Field of practice
experience Years
verified Approved by hospital
MedicalRecord
Field Description
description Details (10+ lines)
diagnosis Main medical issue
treatment Given/Recommended
filePaths Uploaded files
📬 Email Notification

On patient creation:

Password sent to email

Contains health ID + login details

Styled HTML format

🗂️ File Uploads

Supports PDF, JPG, JPEG, PNG

Stored in uploads/ folder

Patients can download from dashboard

🧪 Sample APIs
Login
POST /auth/login

Create Patient
POST /hospital/add-patient

Add Medical Record
POST /record/add/{patientId}

Get Patient Records
GET /patient/records

🚀 Future Enhancements

Cloud storage integration (AWS S3)

Appointment booking

AI-based health suggestions

Multiple hospitals per patient

Mobile app version

🤝 Contributing

Pull requests are welcome!
Please create a branch and open a PR for major changes.

📜 License

This project is open-source under the MIT License.