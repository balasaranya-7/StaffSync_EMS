/**
 * Employee Profile & Detail Views Loader
 */

document.addEventListener("DOMContentLoaded", async () => {
    const urlParams = new URLSearchParams(window.location.search);
    const empId = urlParams.get("id") || 1; // Default to ID 1 if not provided

    await loadEmployeeProfile(empId);
});

async function loadEmployeeProfile(id) {
    const emp = await api.getEmployeeById(id);
    if (!emp) {
        showToast("Employee record not found.", "danger");
        return;
    }

    // Bind Header
    document.getElementById("profileAvatar").textContent = emp.avatar || getInitials(emp.fullName);
    document.getElementById("profileName").textContent = emp.fullName;
    document.getElementById("profileDesignation").textContent = emp.designation;
    document.getElementById("profileEmpId").textContent = emp.empId;
    document.getElementById("profileDept").textContent = emp.departmentName;
    document.getElementById("profileEmail").textContent = emp.email;
    document.getElementById("profilePhone").textContent = emp.phone;
    document.getElementById("profileJoined").textContent = emp.joiningDate;
    document.getElementById("profileManager").textContent = emp.managerName || "N/A";

    const badge = document.getElementById("profileStatusBadge");
    badge.className = `badge ${getStatusBadgeClass(emp.status)}`;
    badge.innerHTML = `<span class="badge-dot"></span>${emp.status}`;

    // Load Tasks for Employee
    const tasksRes = await api.getTasks();
    const myTasks = (tasksRes.data || []).filter(t => t.assignedTo == emp.id);
    const taskContainer = document.getElementById("profileTasksContainer");
    if (myTasks.length === 0) {
        taskContainer.innerHTML = `<p style="color: var(--text-muted); font-size: 0.875rem;">No active work tasks assigned.</p>`;
    } else {
        taskContainer.innerHTML = myTasks.map(t => `
            <div style="border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 1rem; margin-bottom: 0.75rem;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 0.375rem;">
                    <strong style="font-size: 0.9375rem; color: var(--text-main);">${t.title}</strong>
                    <span class="badge ${getStatusBadgeClass(t.status)}">${t.status}</span>
                </div>
                <p style="font-size: 0.8125rem; color: var(--text-muted); margin-bottom: 0.75rem;">${t.description}</p>
                <div style="display: flex; align-items: center; justify-content: space-between; font-size: 0.75rem; color: var(--text-muted);">
                    <span>Deadline: ${t.deadline}</span>
                    <span>Progress: ${t.progress}%</span>
                </div>
                <div class="progress-bar-bg" style="margin-top: 0.375rem;">
                    <div class="progress-bar-fill" style="width: ${t.progress}%;"></div>
                </div>
            </div>
        `).join("");
    }

    // Load Attendance for Employee
    const attRes = await api.getAttendance();
    const myAtt = (attRes.data || []).filter(a => a.employeeId == emp.id);
    const attBody = document.getElementById("profileAttendanceBody");
    if (myAtt.length === 0) {
        attBody.innerHTML = `<tr><td colspan="5" style="text-align: center; color: var(--text-muted);">No attendance records available.</td></tr>`;
    } else {
        attBody.innerHTML = myAtt.map(a => `
            <tr>
                <td>${a.date}</td>
                <td>${a.checkIn}</td>
                <td>${a.checkOut}</td>
                <td>${a.workingHours}</td>
                <td><span class="badge ${getStatusBadgeClass(a.status)}">${a.status}</span></td>
            </tr>
        `).join("");
    }

    // Load Leave Requests for Employee
    const leaveRes = await api.getLeaveRequests();
    const myLeave = (leaveRes.data || []).filter(l => l.employeeId == emp.id);
    const leaveBody = document.getElementById("profileLeaveBody");
    if (myLeave.length === 0) {
        leaveBody.innerHTML = `<tr><td colspan="4" style="text-align: center; color: var(--text-muted);">No leave applications found.</td></tr>`;
    } else {
        leaveBody.innerHTML = myLeave.map(l => `
            <tr>
                <td><strong>${l.leaveType}</strong></td>
                <td>${l.fromDate} to ${l.toDate}</td>
                <td>${l.reason}</td>
                <td><span class="badge ${getStatusBadgeClass(l.status)}">${l.status}</span></td>
            </tr>
        `).join("");
    }
}

function getInitials(name) {
    if (!name) return "EP";
    return name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2);
}

function getStatusBadgeClass(status) {
    switch (status) {
        case 'Active':
        case 'Working':
        case 'Present':
        case 'Approved':
        case 'Completed': return 'badge-success';
        case 'On Leave':
        case 'Late':
        case 'Pending':
        case 'In Progress': return 'badge-warning';
        case 'Inactive':
        case 'Absent':
        case 'Rejected': return 'badge-danger';
        default: return 'badge-secondary';
    }
}
