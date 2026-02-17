# 🚀 Flowdesk – Role-Based Workflow & Request Management System

> A Full-Stack Spring Boot Web Application for Managing Organizational Requests

---

## 📖 Project Overview

Flowdesk is a role-based workflow management system designed to streamline internal organizational processes.  
The application enables employees to submit requests and managers to review, approve, or reject them efficiently.

It follows a clean MVC (Model-View-Controller) architecture using Spring Boot and ensures proper separation of concerns, maintainability, and scalability.

This project demonstrates backend development, database integration, authentication handling, and structured application design.

---

## 🎯 Objectives

- Simplify internal request handling
- Implement role-based access control
- Build structured backend using Spring Boot
- Apply MVC design principles
- Integrate database with JPA
- Develop clean and user-friendly UI

---

## ✨ Key Features

### 🔐 Authentication & Role Management
- Secure login system
- Role-based access (Employee / Manager)
- Session-based authentication

### 👨‍💼 Employee Module
- Submit new requests
- View submitted requests
- Track request status
- Simple dashboard interface

### 🧑‍💼 Manager Module
- View all employee requests
- Approve requests
- Reject requests
- Update request status
- Manage workflow effectively

---

## 🏗 System Architecture

Flowdesk follows a layered MVC architecture:

```
Client (Browser)
        ↓
Controller Layer
        ↓
Service Layer
        ↓
Repository Layer
        ↓
Database
```

### 🔹 Controller Layer
Handles HTTP requests and routes them to appropriate services.

### 🔹 Service Layer
Contains business logic and application rules.

### 🔹 Repository Layer
Handles database interaction using Spring Data JPA.

### 🔹 Database Layer
Stores users, roles, and request data.

---

## 🛠 Technology Stack

| Technology | Purpose |
|------------|----------|
| Java | Core programming language |
| Spring Boot | Backend framework |
| Spring Data JPA | ORM & database operations |
| Maven | Dependency management |
| MySQL / H2 | Database |
| HTML | Structure |
| CSS | Styling |
| JavaScript | Client-side interactions |

---

## 📂 Project Structure

```
Flowdesk/
│
├── pom.xml
├── mvnw / mvnw.cmd
├── src/
│   ├── main/
│   │   ├── java/com/flowdesk/
│   │   │   ├── controller/
│   │   │   ├── service/
│   │   │   ├── repository/
│   │   │   ├── entity/
│   │   │   └── FlowdeskApplication.java
│   │   │
│   │   ├── resources/
│   │   │   ├── application.properties
│   │   │   ├── static/
│   │   │   │   ├── css/
│   │   │   │   ├── Js/
│   │   │   │   ├── login.html
│   │   │   │   ├── employee-dashboard.html
│   │   │   │   └── manager-dashboard.html
│   │
│   └── test/
│
└── HELP.md
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/your-username/Flowdesk.git
cd Flowdesk
```

---

### 2️⃣ Configure Database

Open:

```
src/main/resources/application.properties
```

Update database configuration:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/flowdesk
spring.datasource.username=root
spring.datasource.password=yourpassword

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

---

### 3️⃣ Build & Run Application

Using Maven Wrapper:

```bash
mvnw spring-boot:run
```

OR run the main class:

```
FlowdeskApplication.java
```

---

### 4️⃣ Access Application

Open in browser:

```
http://localhost:8080/login.html
```

---

## 🧪 Testing

- Manual testing performed for:
  - Authentication
  - Request submission
  - Approval/rejection flow
  - Role-based access control
- Verified database updates using JPA

---

## 🔒 Security Considerations

- Role-based access control
- Separation of business logic
- Database integrity using JPA
- Controlled access to dashboards

---

## 🎯 Use Cases

- Leave Management System
- Internal Company Approval Workflow
- Employee Request Tracking
- Enterprise Workflow Automation

---

## 🚀 Future Enhancements

- JWT-based authentication
- Email notifications
- Admin panel
- Dashboard analytics
- REST API integration
- Swagger documentation
- Cloud deployment (AWS / Render / Railway)

---

## 👩‍💻 Developed By

**Sanika Muluk**  
Computer Engineering Student  
Full-Stack Java Developer  

This project was independently designed and developed to demonstrate backend development, database integration, and workflow system implementation.

---

## 📄 License

This project is developed for academic and learning purposes.

---

⭐ If you found this project useful, please give it a star!
