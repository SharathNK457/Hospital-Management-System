
package com.example.hospital.service;

import com.example.hospital.dto.PatientDTO;
import com.example.hospital.entity.Patient;
import com.example.hospital.repository.PatientRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@Transactional
public class PatientServiceImpl implements PatientService {

    private final PatientRepository repository;

    public PatientServiceImpl(PatientRepository repository) {
        this.repository = repository;
    }

    @Override
    public PatientDTO addPatient(PatientDTO dto) {
        validateBusinessRules(dto);
        Patient patient = toEntity(dto);
        patient.setPatientId(null);
        return toDTO(repository.save(patient));
    }

    @Override
    @Transactional(readOnly = true)
    public List<PatientDTO> getAllPatients() {
        return repository.findAll().stream()
                .map(this::toDTO).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public PatientDTO getPatientById(Integer patientId) {
        return toDTO(findPatient(patientId));
    }

    @Override
    public PatientDTO updatePatient(Integer patientId, PatientDTO dto) {
        validateBusinessRules(dto);

        Patient patient = findPatient(patientId);

        patient.setPatientName(dto.getPatientName().trim());
        patient.setAge(dto.getAge());
        patient.setGender(dto.getGender().trim());
        patient.setAdmissionDate(dto.getAdmissionDate());
        patient.setAilment(dto.getAilment().trim());
        patient.setAssignedDoctor(dto.getAssignedDoctor().trim());
        patient.setDepartment(dto.getDepartment().trim());

        return toDTO(repository.save(patient));
    }

    @Override
    public void deletePatient(Integer patientId) {
        repository.delete(findPatient(patientId));
    }

    @Override
    @Transactional(readOnly = true)
    public List<PatientDTO> getAdmissionsBetween(LocalDate start, LocalDate end) {
        if (start == null || end == null || start.isAfter(end)) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Start date must be on or before end date");
        }

        return repository.findByAdmissionDateBetween(start, end)
                .stream().map(this::toDTO).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<PatientDTO> searchByAilment(String ailment) {
        if (ailment == null || ailment.isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Ailment query is required");
        }

        return repository.findByAilmentContainingIgnoreCase(ailment.trim())
                .stream().map(this::toDTO).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<PatientDTO> getByDoctor(String doctor) {
        if (doctor == null || doctor.isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Doctor query is required");
        }

        return repository.findByAssignedDoctorIgnoreCase(doctor.trim())
                .stream().map(this::toDTO).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public Map<String, Long> countPatientsByDoctor() {
        return repository.findAll().stream()
                .collect(Collectors.groupingBy(
                        Patient::getAssignedDoctor,
                        Collectors.counting()));
    }

    // Department-wise patient count
    @Override
    @Transactional(readOnly = true)
    public Map<String, Long> countPatientsByDepartment() {
        return repository.findAll().stream()
                .collect(Collectors.groupingBy(
                        Patient::getDepartment,
                        Collectors.counting()));
    }

    private Patient findPatient(Integer id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Patient not found: " + id));
    }

    private void validateBusinessRules(PatientDTO dto) {
        if (dto.getAge() == null || dto.getAge() < 0 || dto.getAge() > 120) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Age must be between 0 and 120");
        }

        if (dto.getAilment() == null || dto.getAilment().isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Ailment cannot be empty");
        }

        if (dto.getAssignedDoctor() == null || dto.getAssignedDoctor().isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Assigned doctor cannot be empty");
        }

        if (dto.getDepartment() == null || dto.getDepartment().isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Department cannot be empty");
        }
    }

    private Patient toEntity(PatientDTO dto) {
        Patient p = new Patient();

        p.setPatientName(dto.getPatientName().trim());
        p.setAge(dto.getAge());
        p.setGender(dto.getGender().trim());
        p.setAdmissionDate(dto.getAdmissionDate());
        p.setAilment(dto.getAilment().trim());
        p.setAssignedDoctor(dto.getAssignedDoctor().trim());
        p.setDepartment(dto.getDepartment().trim());

        return p;
    }

    private PatientDTO toDTO(Patient p) {
        PatientDTO dto = new PatientDTO();

        dto.setPatientId(p.getPatientId());
        dto.setPatientName(p.getPatientName());
        dto.setAge(p.getAge());
        dto.setGender(p.getGender());
        dto.setAdmissionDate(p.getAdmissionDate());
        dto.setAilment(p.getAilment());
        dto.setAssignedDoctor(p.getAssignedDoctor());
        dto.setDepartment(p.getDepartment());

        return dto;
    }
}
