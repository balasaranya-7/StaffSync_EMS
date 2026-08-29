/**
 * Attendance Module Logic
 */

let allEmployeesList = [];

document.addEventListener("DOMContentLoaded", async () => {
    await loadEmployeesSelect();
    await loadAttendanceLogs();
    setupEventListeners();
});

async function loadEmployeesSelect() {
    const empRes = await api.getEmployees();
    allEmployeesList = empRes.data || [];
    const select = document.getElementById("attEmpSelect");
    if (select) {
        select.innerHTML = `<option value="">Select Employee</option>` +
            allEmployeesList.map(e => `<option value="${e.id}">${e.fullName} (${e.empId})</option>`).join("");
    }
}

async function loadAttendanceLogs() {
    const searchVal = document.getElementById("attSearchInput")?.value || "";
    const statusVal = document.getElementById("attStatusFilter")?.value || "";

    const res = await api.getAttendance({
        search: searchVal,
        status: statusVal
    });

    const logs = res.data || [];
    renderAttendanceTable(logs);
    updateAttendanceCounters(logs);
}

function renderAttendanceTable(logs) {
    const tbody = document.getElementById("attendanceTableBody");
    if (!tbody) return;

    if (logs.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--text-muted); padding: 2rem;">No attendance records found.</td></tr>`;
        return;
    }

    tbody.innerHTML = logs.map(a => `
        <tr>
            <td>
                <a href="employee-details.html?id=${a.employeeId}" style="font-weight: 600; color: var(--text-main);">${a.employeeName}</a>
            </td>
            <td><strong style="color: var(--primary-light);">${a.empId}</strong></td>
            <td>${a.date}</td>
            <td>${a.checkIn || '-'}</td>
            <td>${a.checkOut || '-'}</td>
            <td>${a.workingHours || '0h 00m'}</td>
            <td><span class="badge ${getStatusBadgeClass(a.status)}"><span class="badge-dot"></span>${a.status}</span></td>
        </tr>
    `).join("");
}

function updateAttendanceCounters(logs) {
    document.getElementById("attCountPresent").textContent = logs.filter(l => l.status === "Present").length;
    document.getElementById("attCountAbsent").textContent = logs.filter(l => l.status === "Absent").length;
    document.getElementById("attCountLate").textContent = logs.filter(l => l.status === "Late").length;
    document.getElementById("attCountHalfDay").textContent = logs.filter(l => l.status === "Half Day").length;
}

function setupEventListeners() {
    document.getElementById("attSearchInput")?.addEventListener("input", () => loadAttendanceLogs());
    document.getElementById("attStatusFilter")?.addEventListener("change", () => loadAttendanceLogs());

    document.getElementById("openMarkAttBtn")?.addEventListener("click", () => {
        document.getElementById("attForm").reset();
        document.getElementById("attFormDate").value = new Date().toISOString().split("T")[0];
        openModal("attModal");
    });

    document.getElementById("attForm")?.addEventListener("submit", async (e) => {
        e.preventDefault();
        const empId = document.getElementById("attEmpSelect").value;
        const empObj = allEmployeesList.find(e => e.id == empId);
        
        const payload = {
            employeeId: parseInt(empId),
            employeeName: empObj ? empObj.fullName : "Employee",
            empId: empObj ? empObj.empId : "EMP-0000",
            date: document.getElementById("attFormDate").value,
            checkIn: document.getElementById("attFormCheckIn").value || "09:00 AM",
            checkOut: document.getElementById("attFormCheckOut").value || "05:00 PM",
            workingHours: "8h 00m",
            status: document.getElementById("attFormStatus").value
        };

        await api.markAttendance(payload);
        showToast("Attendance logged successfully.");
        closeModal("attModal");
        await loadAttendanceLogs();
    });
}

function getStatusBadgeClass(status) {
    switch (status) {
        case 'Present': return 'badge-success';
        case 'Late': return 'badge-warning';
        case 'Half Day': return 'badge-info';
        case 'Absent': return 'badge-danger';
        default: return 'badge-secondary';
    }
}
