
package com.example.hospital.service;

import com.example.hospital.dto.PatientDTO;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

public interface PatientService {

    PatientDTO addPatient(PatientDTO dto);

    List<PatientDTO> getAllPatients();

    PatientDTO getPatientById(Integer patientId);

    PatientDTO updatePatient(Integer patientId, PatientDTO dto);

    void deletePatient(Integer patientId);

    List<PatientDTO> getAdmissionsBetween(LocalDate start, LocalDate end);

    List<PatientDTO> searchByAilment(String ailment);

    List<PatientDTO> getByDoctor(String doctor);

    Map<String, Long> countPatientsByDoctor();

    // Department-wise patient count
    Map<String, Long> countPatientsByDepartment();
}
