# Hospital Management System REST API

A full-stack mini-project using Java 17, Spring Boot 3.5.6, Spring Data JPA, MySQL, Bootstrap 5 and Vanilla JavaScript.

## Project layers

1. **Presentation:** `PatientController` exposes REST endpoints; the Bootstrap frontend is in `src/main/resources/static/`.
2. **Business logic:** `PatientService` and `PatientServiceImpl` validate patient data and calculate patient counts by doctor.
3. **Persistence:** `Patient` entity and `PatientRepository` use Spring Data JPA.
4. **Database:** MySQL `hospital_db`, table `Patients`.

## Requirements

- JDK 17 or later
- Maven 3.6+
- MySQL Server 8+

## 1. Create the database

Open MySQL Workbench or MySQL Command Line and run:

```sql
CREATE DATABASE hospital_db;
```

The complete table definition is also provided in `src/main/resources/schema.sql`. Hibernate is configured with `ddl-auto=update`, so it can create/update the table when the application starts.

## 2. Configure MySQL

Open `src/main/resources/application.properties` and set your MySQL username and password:

```properties
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

Alternatively, set environment variables `DB_URL`, `DB_USERNAME`, and `DB_PASSWORD`.

## 3. Run the project

Open Command Prompt/Terminal in the folder containing `pom.xml`:

```bash
mvn clean spring-boot:run
```

Or build a JAR:

```bash
mvn clean package
java -jar target/hospital-management-system-1.0.0.jar
```

Open the frontend:

`http://localhost:8080/`

## REST API endpoints

Base URL: `http://localhost:8080/api/v1/patients`

| Operation | Method | Endpoint | Success |
|---|---|---|---|
| Add patient | POST | `/api/v1/patients` | 201 |
| Display all | GET | `/api/v1/patients` | 200 |
| Get by ID | GET | `/api/v1/patients/{patientId}` | 200 |
| Update | PUT | `/api/v1/patients/{patientId}` | 200 |
| Delete | DELETE | `/api/v1/patients/{patientId}` | 204 |
| Admissions report | GET | `/api/v1/patients/reports/admissions?start=2026-01-01&end=2026-12-31` | 200 |
| Ailment report | GET | `/api/v1/patients/reports/ailment?ailment=fever` | 200 |
| Doctor report | GET | `/api/v1/patients/reports/doctor?doctor=Dr.%20Ravi` | 200 |
| Patient count by doctor | GET | `/api/v1/patients/reports/doctor-count` | 200 |

## Sample JSON for POST / PUT

```json
{
  "patientName": "Arun Kumar",
  "age": 35,
  "gender": "Male",
  "admissionDate": "2026-11-21",
  "ailment": "Fever",
  "assignedDoctor": "Dr. Ravi"
}
```

For update, send the same JSON to `/api/v1/patients/{patientId}`.

## Validation

- Age must be from 0 through 120.
- Patient name and gender are required.
- Ailment and assigned doctor cannot be empty.
- Admission date is required.
- Invalid request data returns HTTP 400 with a JSON message.
- A patient ID that does not exist returns HTTP 404.

## Notes

- The required schema does not include a medical department column. Therefore, this implementation provides patient counts grouped by assigned doctor. To calculate counts by medical department, add a `Department` column to the schema and corresponding entity/DTO fields.
- The frontend uses Bootstrap from a CDN, so an internet connection is needed to load Bootstrap styling. The REST API itself runs locally.
