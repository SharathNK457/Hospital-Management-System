const API = "/api/v1/patients";
const form = document.getElementById("patientForm");
const tableBody = document.getElementById("patientTable");

function showAlert(message, type = "success") {
    document.getElementById("alertBox").innerHTML =
        `<div class="alert alert-${type} alert-dismissible fade show" role="alert">${escapeHtml(message)}<button type="button" class="btn-close" data-bs-dismiss="alert"></button></div>`;
}
function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
async function request(url, options = {}) {
    const response = await fetch(url, options);
    if (response.status === 204) return null;
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.message || `Request failed (${response.status})`);
    return data;
}
function payload() {
    return {
        patientName: document.getElementById("patientName").value.trim(),
        age: Number(document.getElementById("age").value),
        gender: document.getElementById("gender").value,
        admissionDate: document.getElementById("admissionDate").value,
        ailment: document.getElementById("ailment").value.trim(),
        assignedDoctor: document.getElementById("assignedDoctor").value.trim()
    };
}
async function loadPatients() {
    try { renderPatients(await request(API)); }
    catch (error) { showAlert(error.message, "danger"); }
}
function renderPatients(patients) {
    if (!patients.length) {
        tableBody.innerHTML = '<tr><td colspan="8" class="text-center">No patient records found</td></tr>';
        return;
    }
    tableBody.innerHTML = patients.map(p => `<tr>
        <td>${p.patientId}</td><td>${escapeHtml(p.patientName)}</td><td>${p.age}</td>
        <td>${escapeHtml(p.gender)}</td><td>${escapeHtml(p.admissionDate)}</td>
        <td>${escapeHtml(p.ailment)}</td><td>${escapeHtml(p.assignedDoctor)}</td>
        <td><button class="btn btn-sm btn-warning action-btn" onclick="editPatient(${p.patientId})">Edit</button>
        <button class="btn btn-sm btn-danger action-btn" onclick="deletePatient(${p.patientId})">Delete</button></td>
    </tr>`).join("");
}
form.addEventListener("submit", async event => {
    event.preventDefault();
    const id = document.getElementById("patientId").value;
    try {
        await request(id ? `${API}/${id}` : API, {
            method: id ? "PUT" : "POST",
            headers: {"Content-Type":"application/json"},
            body: JSON.stringify(payload())
        });
        showAlert(id ? "Patient updated successfully" : "Patient added successfully");
        resetForm();
        loadPatients();
    } catch (error) { showAlert(error.message, "danger"); }
});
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
        document.getElementById("formTitle").textContent = "Update Patient";
        document.getElementById("saveButton").textContent = "Update Patient";
        document.getElementById("cancelEdit").hidden = false;
        window.scrollTo({top: 0, behavior: "smooth"});
    } catch (error) { showAlert(error.message, "danger"); }
}
async function deletePatient(id) {
    if (!confirm("Are you sure you want to delete this patient?")) return;
    try {
        await request(`${API}/${id}`, {method:"DELETE"});
        showAlert("Patient deleted successfully");
        loadPatients();
    } catch (error) { showAlert(error.message, "danger"); }
}
function resetForm() {
    form.reset();
    document.getElementById("patientId").value = "";
    document.getElementById("formTitle").textContent = "Add Patient";
    document.getElementById("saveButton").textContent = "Add Patient";
    document.getElementById("cancelEdit").hidden = true;
}
function renderReport(data) {
    const output = document.getElementById("reportOutput");
    if (!Array.isArray(data)) {
        output.innerHTML = `<pre class="bg-light p-3 rounded">${escapeHtml(JSON.stringify(data, null, 2))}</pre>`;
    } else if (!data.length) {
        output.innerHTML = '<div class="alert alert-info mb-0">No matching patients found.</div>';
    } else {
        output.innerHTML = `<div class="table-responsive"><table class="table table-bordered table-sm"><thead><tr><th>ID</th><th>Name</th><th>Age</th><th>Ailment</th><th>Doctor</th><th>Admission</th></tr></thead><tbody>${
            data.map(p => `<tr><td>${p.patientId}</td><td>${escapeHtml(p.patientName)}</td><td>${p.age}</td><td>${escapeHtml(p.ailment)}</td><td>${escapeHtml(p.assignedDoctor)}</td><td>${escapeHtml(p.admissionDate)}</td></tr>`).join("")
        }</tbody></table></div>`;
    }
}
async function runReport(url) {
    try { renderReport(await request(url)); }
    catch (error) { showAlert(error.message, "danger"); }
}
document.getElementById("dateReport").addEventListener("click", () => {
    const start = document.getElementById("reportStart").value;
    const end = document.getElementById("reportEnd").value;
    if (!start || !end) return showAlert("Select both start and end dates", "warning");
    const params = new URLSearchParams({start, end});
    runReport(`${API}/reports/admissions?${params}`);
});
document.getElementById("ailmentReport").addEventListener("click", () => {
    const ailment = document.getElementById("reportAilment").value.trim();
    if (!ailment) return showAlert("Enter an ailment", "warning");
    runReport(`${API}/reports/ailment?${new URLSearchParams({ailment})}`);
});
document.getElementById("doctorReport").addEventListener("click", () => {
    const doctor = document.getElementById("reportDoctor").value.trim();
    if (!doctor) return showAlert("Enter a doctor name", "warning");
    runReport(`${API}/reports/doctor?${new URLSearchParams({doctor})}`);
});
document.getElementById("doctorCountReport").addEventListener("click", () => runReport(`${API}/reports/doctor-count`));
document.getElementById("showAll").addEventListener("click", () => { document.getElementById("reportOutput").innerHTML = ""; loadPatients(); });
document.getElementById("refreshButton").addEventListener("click", loadPatients);
document.getElementById("cancelEdit").addEventListener("click", resetForm);
loadPatients();
