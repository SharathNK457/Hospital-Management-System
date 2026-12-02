
const API = "/api/v1/patients";

const form = document.getElementById("patientForm");
const tableBody = document.getElementById("patientTable");

// Show alert messages
function showAlert(message, type = "success") {
    const alertBox = document.getElementById("alertBox");

    alertBox.innerHTML = `
        <div class="alert alert-${type} alert-dismissible fade show" role="alert">
            ${escapeHtml(message)}
            <button type="button" class="btn-close"
                    aria-label="Close"
                    onclick="this.parentElement.remove()">
            </button>
        </div>
    `;
}

// Escape HTML
function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, c => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[c]));
}

// API request
async function request(url, options = {}) {
    const response = await fetch(url, {
        ...options,
        cache: "no-store"
    });

    if (response.status === 204) {
        return null;
    }

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw new Error(data.message || `Request failed (${response.status})`);
    }

    return data;
}

// Get patient form data
function payload() {
    return {
        patientName: document.getElementById("patientName").value.trim(),
        age: Number(document.getElementById("age").value),
        gender: document.getElementById("gender").value,
        admissionDate: document.getElementById("admissionDate").value,
        ailment: document.getElementById("ailment").value.trim(),
        assignedDoctor: document.getElementById("assignedDoctor").value.trim(),
        department: document.getElementById("department").value
    };
}

// Load all patients
async function loadPatients() {
    try {
        const patients = await request(API);

        if (!Array.isArray(patients)) {
            throw new Error("Invalid patient data received from server");
        }

        renderPatients(patients);

    } catch (error) {
        console.error("Error loading patients:", error);
        showAlert(error.message, "danger");
    }
}

// Display all patients with continuous numbering
function renderPatients(patients) {
    if (!patients || patients.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="9" class="text-center">
                    No patient records found
                </td>
            </tr>
        `;
        return;
    }

    const sortedPatients = [...patients].sort(
        (a, b) => Number(a.patientId) - Number(b.patientId)
    );

    tableBody.innerHTML = sortedPatients.map((p, index) => `
        <tr>
            <td>${index + 1}</td>
            <td>${escapeHtml(p.patientName)}</td>
            <td>${escapeHtml(p.age)}</td>
            <td>${escapeHtml(p.gender)}</td>
            <td>${escapeHtml(p.admissionDate)}</td>
            <td>${escapeHtml(p.ailment)}</td>
            <td>${escapeHtml(p.assignedDoctor)}</td>
            <td>${escapeHtml(p.department)}</td>
            <td>
                <button type="button"
                        class="btn btn-sm btn-warning action-btn"
                        onclick="editPatient(${Number(p.patientId)})">
                    Edit
                </button>

                <button type="button"
                        class="btn btn-sm btn-danger action-btn"
                        onclick="deletePatient(${Number(p.patientId)})">
                    Delete
                </button>
            </td>
        </tr>
    `).join("");
}

// Add or update patient
form.addEventListener("submit", async event => {
    event.preventDefault();

    const id = document.getElementById("patientId").value;

    try {
        await request(id ? `${API}/${id}` : API, {
            method: id ? "PUT" : "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload())
        });

        showAlert(
            id ? "Patient updated successfully" :
                 "Patient added successfully"
        );

        resetForm();
        await loadPatients();

    } catch (error) {
        console.error(error);
        showAlert(error.message, "danger");
    }
});

// Edit patient
async function editPatient(id) {
    try {
        const p = await request(`${API}/${id}`);

        document.getElementById("patientId").value = p.patientId;
        document.getElementById("patientName").value = p.patientName;
        document.getElementById("age").value = p.age;
        document.getElementById("gender").value = p.gender;
        document.getElementById("admissionDate").value = p.admissionDate;
        document.getElementById("ailment").value = p.ailment;
        document.getElementById("assignedDoctor").value = p.assignedDoctor;
        document.getElementById("department").value = p.department;

        document.getElementById("formTitle").textContent = "Update Patient";
        document.getElementById("saveButton").textContent = "Update Patient";
        document.getElementById("cancelEdit").hidden = false;

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    } catch (error) {
        console.error(error);
        showAlert(error.message, "danger");
    }
}

// Delete patient
async function deletePatient(id) {
    if (!confirm("Are you sure you want to delete this patient?")) {
        return;
    }

    try {
        await request(`${API}/${id}`, {
            method: "DELETE"
        });

        showAlert("Patient deleted successfully");
        await loadPatients();

    } catch (error) {
        console.error(error);
        showAlert(error.message, "danger");
    }
}

// Reset form
function resetForm() {
    form.reset();

    document.getElementById("patientId").value = "";
    document.getElementById("formTitle").textContent = "Add Patient";
    document.getElementById("saveButton").textContent = "Save Patient";
    document.getElementById("cancelEdit").hidden = true;
}

// Render reports
function renderReport(data) {
    const output = document.getElementById("reportOutput");

    if (!Array.isArray(data)) {
        output.innerHTML = `
            <pre class="bg-light p-3 rounded">${escapeHtml(
                JSON.stringify(data, null, 2)
            )}</pre>
        `;
        return;
    }

    if (!data.length) {
        output.innerHTML = `
            <div class="alert alert-info">
                No matching patients found.
            </div>
        `;
        return;
    }

    output.innerHTML = `
        <div class="table-responsive">
            <table class="table table-bordered table-striped table-sm">
                <thead>
                    <tr>
                        <th>No.</th>
                        <th>Name</th>
                        <th>Age</th>
                        <th>Ailment</th>
                        <th>Doctor</th>
                        <th>Department</th>
                        <th>Admission</th>
                    </tr>
                </thead>

                <tbody>
                    ${data.map((p, index) => `
                        <tr>
                            <td>${index + 1}</td>
                            <td>${escapeHtml(p.patientName)}</td>
                            <td>${escapeHtml(p.age)}</td>
                            <td>${escapeHtml(p.ailment)}</td>
                            <td>${escapeHtml(p.assignedDoctor)}</td>
                            <td>${escapeHtml(p.department)}</td>
                            <td>${escapeHtml(p.admissionDate)}</td>
                        </tr>
                    `).join("")}
                </tbody>
            </table>
        </div>
    `;
}

// Run report
async function runReport(url) {
    try {
        const data = await request(url);
        renderReport(data);

    } catch (error) {
        console.error(error);
        showAlert(error.message, "danger");
    }
}

// Admission date report
document.getElementById("dateReport").addEventListener("click", () => {
    const start = document.getElementById("reportStart").value;
    const end = document.getElementById("reportEnd").value;

    if (!start || !end) {
        showAlert("Select both start and end dates", "warning");
        return;
    }

    const params = new URLSearchParams({ start, end });
    runReport(`${API}/reports/admissions?${params}`);
});

// Ailment report
document.getElementById("ailmentReport").addEventListener("click", () => {
    const ailment = document.getElementById("reportAilment").value.trim();

    if (!ailment) {
        showAlert("Enter an ailment", "warning");
        return;
    }

    runReport(`${API}/reports/ailment?${new URLSearchParams({ ailment })}`);
});

// Doctor report
document.getElementById("doctorReport").addEventListener("click", () => {
    const doctor = document.getElementById("reportDoctor").value.trim();

    if (!doctor) {
        showAlert("Enter a doctor name", "warning");
        return;
    }

    runReport(`${API}/reports/doctor?${new URLSearchParams({ doctor })}`);
});

// Doctor-wise count
document.getElementById("doctorCountReport").addEventListener("click", () => {
    runReport(`${API}/reports/doctor-count`);
});

// Department-wise count
document.getElementById("departmentCountReport").addEventListener("click", () => {
    runReport(`${API}/reports/department-count`);
});

// Show all patients
document.getElementById("showAll").addEventListener("click", async () => {
    alert("Show All Patients button clicked!");

    document.getElementById("reportOutput").innerHTML = "";

    await loadPatients();
});

// Refresh patients
document.getElementById("refreshButton").addEventListener("click", loadPatients);

// Cancel edit
document.getElementById("cancelEdit").addEventListener("click", resetForm);

// Initial loading
loadPatients();
