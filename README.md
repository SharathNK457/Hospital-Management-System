# Hospital Management System

**Live Project:** https://hospital-management-system-production-68ab63e7.up.railway.app/

A web-based Hospital Management System developed using Spring Boot, MySQL, HTML, CSS, Bootstrap, and JavaScript. The application allows users to add, view, update, delete, and manage patient records through a simple and user-friendly interface.

## Features

- Add new patient records.
- View all patient records.
- Update existing patient details.
- Delete patient records.
- Enter patient name, age, gender, and admission date.
- Select the assigned doctor from the available list.
- Select the patient's department.
- Record patient ailments.
- Validate patient details before saving.
- Restrict patient age between 0 and 120.
- Search and generate reports by admission date.
- Search patients by ailment.
- Search patients by assigned doctor.
- Display doctor-wise patient counts.
- Display department-wise patient counts.
- Display continuous row numbers even after deleting patients.
- Responsive and user-friendly interface.

## Technologies Used

**Frontend**
- HTML5
- CSS3
- Bootstrap 5
- JavaScript
- Fetch API

**Backend**
- Java
- Spring Boot 3.5.6
- Spring Data JPA
- Hibernate
- REST API

**Database**
- MySQL

**Tools**
- Maven
- MySQL Workbench
- Git and GitHub
- Railway (Deployment)

## Project Architecture

The project follows a layered architecture:

1. **Controller Layer:** Handles HTTP requests and REST API endpoints.
2. **Service Layer:** Contains the business logic and patient management operations.
3. **Repository Layer:** Communicates with the MySQL database using Spring Data JPA.
4. **Entity Layer:** Represents the patient database table.
5. **DTO Layer:** Transfers patient data between the frontend and backend.
6. **Frontend Layer:** Provides the user interface using HTML, CSS, Bootstrap, and JavaScript.

## REST API Endpoints

**Base URL:**

```text
https://hospital-management-system-production-68ab63e7.up.railway.app/api/v1/patients
```

| Operation | HTTP Method | Endpoint |
|---|---|---|
| Add Patient | POST | `/` |
| Get All Patients | GET | `/` |
| Get Patient by ID | GET | `/{id}` |
| Update Patient | PUT | `/{id}` |
| Delete Patient | DELETE | `/{id}` |

### Report Endpoints

| Operation | HTTP Method | Endpoint |
|---|---|---|
| Search by Admission Date | GET | `/reports/admissions?start={start}&end={end}` |
| Search by Ailment | GET | `/reports/ailment?ailment={ailment}` |
| Search by Doctor | GET | `/reports/doctor?doctor={doctor}` |
| Doctor-wise Patient Count | GET | `/reports/doctor-count` |
| Department-wise Patient Count | GET | `/reports/department-count` |

## Database Configuration

The application uses MySQL as its relational database.

To configure the database locally:

1. Install MySQL Server.
2. Create a database named `hospital_db`.
3. Configure the database connection in `application.properties` using your local database credentials.
4. Run the Spring Boot application.

For deployment, database connection details are configured using Railway environment variables.

**Note:** Do not commit actual database passwords or other sensitive credentials to GitHub.

## How to Run the Project Locally

### Prerequisites

- Java JDK 21
- Maven
- MySQL Server
- Git
  
### Project Folder Structure
hospital-management-system/
├── pom.xml
├── README.md
├── .gitignore
├── .classpath
├── .project
│
├── src/
│   ├── main/
│   │   ├── java/com/example/hospital/
│   │   │   ├── HospitalManagementApplication.java
│   │   │   ├── controller/
│   │   │   │   ├── PatientController.java
│   │   │   │   └── GlobalExceptionHandler.java
│   │   │   ├── dto/
│   │   │   │   └── PatientDTO.java
│   │   │   ├── entity/
│   │   │   │   └── Patient.java
│   │   │   ├── repository/
│   │   │   │   └── PatientRepository.java
│   │   │   └── service/
│   │   │       ├── PatientService.java
│   │   │       └── PatientServiceImpl.java
│   │   │
│   │   └── resources/
│   │       ├── application.properties
│   │       ├── schema.sql
│   │       └── static/
│   │           ├── index.html
│   │           ├── css/
│   │           │   └── style.css
│   │           └── js/
│   │               └── app.js
│   │
│   └── test/
│       └── java/
│
└── target/

### Steps

1. Clone the repository:

```bash
git clone https://github.com/SharathNK457/Hospital-Management-System.git
```

2. Open the project folder in your IDE.

3. Create the MySQL database:

```sql
CREATE DATABASE hospital_db;
```

4. Configure your local database connection in `application.properties`.

5. Run the main Spring Boot application:

```text
HospitalManagementApplication.java
```

6. Open the application in your browser:

```text
http://localhost:8081/
```

## Screenshots
<img width="1891" height="922" alt="image" src="https://github.com/user-attachments/assets/c7f67225-ad6d-4d07-bbd8-390dade0c113" />
<img width="538" height="918" alt="image" src="https://github.com/user-attachments/assets/1cc6d681-9611-452e-8d54-dac6c971bdd2" />
<img width="1517" height="498" alt="image" src="https://github.com/user-attachments/assets/163fee51-2256-4661-a1b6-871ca774eb96" />



### Application UI

#### 1. Add Patient

<!-- Add your Add Patient screenshot here -->

#### 2. View Patients

<!-- Add your View Patients screenshot here -->

#### 3. Update and Delete Patient

<!-- Add your Update and Delete screenshot here -->

#### 4. Patient Reports

<!-- Add your Reports screenshot here -->

### Postman API Testing

#### 1. Get All Patients

#### 2. Get Patient by ID

#### 3. Add Patient (POST)

#### 4. Update Patient (PUT)

#### 5. Delete Patient (DELETE)

## Deployment

The application is deployed using **Railway**.

- **Live Application:** https://hospital-management-system-production-68ab63e7.up.railway.app/
- **Backend:** Spring Boot
- **Database:** Railway MySQL
- **Source Code:** https://github.com/SharathNK457/Hospital-Management-System

## GitHub Repository

https://github.com/SharathNK457/Hospital-Management-System

## Author

**SHARATH N K**

- GitHub: https://github.com/SharathNK457

---

*This project was developed as an academic mini project to demonstrate full-stack web development, REST API development, database integration, and CRUD operations using Spring Boot and MySQL.*
