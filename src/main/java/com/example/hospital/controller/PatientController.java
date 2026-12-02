
package com.example.hospital.controller;

import com.example.hospital.dto.PatientDTO;
import com.example.hospital.service.PatientService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/patients")
@CrossOrigin
public class PatientController {

    private final PatientService service;

    public PatientController(PatientService service) {
        this.service = service;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public PatientDTO addPatient(@Valid @RequestBody PatientDTO dto) {
        return service.addPatient(dto);
    }

    @GetMapping
    public List<PatientDTO> getAllPatients() {
        return service.getAllPatients();
    }

    @GetMapping("/{patientId}")
    public PatientDTO getPatientById(@PathVariable Integer patientId) {
        return service.getPatientById(patientId);
    }

    @PutMapping("/{patientId}")
    public PatientDTO updatePatient(
            @PathVariable Integer patientId,
            @Valid @RequestBody PatientDTO dto) {
        return service.updatePatient(patientId, dto);
    }

    @DeleteMapping("/{patientId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deletePatient(@PathVariable Integer patientId) {
        service.deletePatient(patientId);
    }

    @GetMapping("/reports/admissions")
    public List<PatientDTO> admissionsReport(
            @RequestParam LocalDate start,
            @RequestParam LocalDate end) {
        return service.getAdmissionsBetween(start, end);
    }

    @GetMapping("/reports/ailment")
    public List<PatientDTO> ailmentReport(@RequestParam String ailment) {
        return service.searchByAilment(ailment);
    }

    @GetMapping("/reports/doctor")
    public List<PatientDTO> doctorReport(@RequestParam String doctor) {
        return service.getByDoctor(doctor);
    }

    @GetMapping("/reports/doctor-count")
    public Map<String, Long> doctorCountReport() {
        return service.countPatientsByDoctor();
    }

    // Department-wise patient count API
    @GetMapping("/reports/department-count")
    public Map<String, Long> departmentCountReport() {
        return service.countPatientsByDepartment();
    }
}
