/**
 * Leave Management Module Logic
 */

let allEmployeesList = [];

document.addEventListener("DOMContentLoaded", async () => {
    await loadEmployeesSelect();
    await loadLeaveRequests();
    setupEventListeners();
});

async function loadEmployeesSelect() {
    const empRes = await api.getEmployees();
    allEmployeesList = empRes.data || [];
    const select = document.getElementById("leaveEmpSelect");
    if (select) {
        select.innerHTML = `<option value="">Select Employee</option>` +
            allEmployeesList.map(e => `<option value="${e.id}">${e.fullName} (${e.empId})</option>`).join("");
    }
}

async function loadLeaveRequests() {
    const statusVal = document.getElementById("leaveStatusFilter")?.value || "";
    const res = await api.getLeaveRequests({ status: statusVal });
    const list = res.data || [];

    renderLeaveTable(list);
    updateLeaveCounters(list);
}

function renderLeaveTable(list) {
    const tbody = document.getElementById("leaveTableBody");
    if (!tbody) return;

    if (list.length === 0) {
        tbody.innerHTML = `<tr><td colspan="8" style="text-align: center; color: var(--text-muted); padding: 2rem;">No leave requests found.</td></tr>`;
        return;
    }

    tbody.innerHTML = list.map(l => `
        <tr>
            <td>
                <a href="employee-details.html?id=${l.employeeId}" style="font-weight: 600; color: var(--text-main);">${l.employeeName}</a>
            </td>
            <td><strong style="color: var(--primary-light);">${l.empId}</strong></td>
            <td>${l.departmentName}</td>
            <td><strong>${l.leaveType}</strong></td>
            <td style="font-size: 0.8125rem;">${l.fromDate} to ${l.toDate}</td>
            <td style="font-size: 0.8125rem; color: var(--text-muted); max-width: 200px;">${l.reason}</td>
            <td><span class="badge ${getStatusBadgeClass(l.status)}"><span class="badge-dot"></span>${l.status}</span></td>
            <td style="text-align: right;">
                ${l.status === 'Pending' ? `
                    <button class="btn btn-success btn-sm" onclick="updateStatus(${l.id}, 'Approved')">Approve</button>
                    <button class="btn btn-danger btn-sm" onclick="updateStatus(${l.id}, 'Rejected')">Reject</button>
                ` : `
                    <span style="font-size: 0.75rem; color: var(--text-muted);">Action Recorded</span>
                `}
            </td>
        </tr>
    `).join("");
}

function updateLeaveCounters(list) {
    document.getElementById("leaveCountPending").textContent = list.filter(l => l.status === "Pending").length;
    document.getElementById("leaveCountApproved").textContent = list.filter(l => l.status === "Approved").length;
    document.getElementById("leaveCountRejected").textContent = list.filter(l => l.status === "Rejected").length;
}

function setupEventListeners() {
    document.getElementById("leaveStatusFilter")?.addEventListener("change", () => loadLeaveRequests());

    document.getElementById("openApplyLeaveBtn")?.addEventListener("click", () => {
        document.getElementById("leaveForm").reset();
        document.getElementById("leaveFromDate").value = new Date().toISOString().split("T")[0];
        document.getElementById("leaveToDate").value = new Date().toISOString().split("T")[0];
        openModal("leaveModal");
    });

    document.getElementById("leaveForm")?.addEventListener("submit", async (e) => {
        e.preventDefault();
        const empId = document.getElementById("leaveEmpSelect").value;
        const empObj = allEmployeesList.find(e => e.id == empId);

        const payload = {
            employeeId: parseInt(empId),
            employeeName: empObj ? empObj.fullName : "Employee",
            empId: empObj ? empObj.empId : "EMP-0000",
            departmentName: empObj ? empObj.departmentName : "Engineering",
            leaveType: document.getElementById("leaveType").value,
            fromDate: document.getElementById("leaveFromDate").value,
            toDate: document.getElementById("leaveToDate").value,
            reason: document.getElementById("leaveReason").value,
            status: "Pending"
        };

        await api.createLeaveRequest(payload);
        showToast("Leave request submitted for manager approval.");
        closeModal("leaveModal");
        await loadLeaveRequests();
    });
}

async function updateStatus(id, newStatus) {
    await api.updateLeaveStatus(id, newStatus);
    showToast(`Leave request ${newStatus.toLowerCase()}.`, newStatus === 'Approved' ? 'success' : 'danger');
    await loadLeaveRequests();
}

function getStatusBadgeClass(status) {
    switch (status) {
        case 'Approved': return 'badge-success';
        case 'Pending': return 'badge-warning';
        case 'Rejected': return 'badge-danger';
        default: return 'badge-secondary';
    }
}
