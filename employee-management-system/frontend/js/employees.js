/**
 * Employee Directory Handler (CRUD, Filtering, Searching)
 */

let allEmployees = [];
let allDepartments = [];

document.addEventListener("DOMContentLoaded", async () => {
    await loadInitialOptions();
    await loadEmployees();
    setupEventListeners();
});

async function loadInitialOptions() {
    const deptRes = await api.getDepartments();
    allDepartments = deptRes.data || [];

    const deptFilterSelect = document.getElementById("empDeptFilter");
    const empFormDeptSelect = document.getElementById("empFormDepartment");

    const deptOptions = allDepartments.map(d => `<option value="${d.id}">${d.name}</option>`).join("");
    if (deptFilterSelect) deptFilterSelect.innerHTML = `<option value="">All Departments</option>` + deptOptions;
    if (empFormDeptSelect) empFormDeptSelect.innerHTML = `<option value="">Select Department</option>` + deptOptions;

    // Load managers dropdown for form
    const empRes = await api.getEmployees();
    allEmployees = empRes.data || [];
    const mgrSelect = document.getElementById("empFormManager");
    if (mgrSelect) {
        mgrSelect.innerHTML = `<option value="">Select Manager (Optional)</option>` + 
            allEmployees.map(e => `<option value="${e.id}">${e.fullName} (${e.designation})</option>`).join("");
    }
}

async function loadEmployees() {
    const searchVal = document.getElementById("empSearchInput")?.value || "";
    const deptVal = document.getElementById("empDeptFilter")?.value || "";
    const statusVal = document.getElementById("empStatusFilter")?.value || "";

    const res = await api.getEmployees({
        search: searchVal,
        departmentId: deptVal,
        status: statusVal
    });

    const list = res.data || [];
    renderEmployeeTable(list);
    document.getElementById("empTotalCount").textContent = list.length;
}

function renderEmployeeTable(employees) {
    const tbody = document.getElementById("employeesTableBody");
    if (!tbody) return;

    if (employees.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="9" style="text-align: center; padding: 2rem; color: var(--text-muted);">
                    No matching employee records found.
                </td>
            </tr>
        `;
        return;
    }

    tbody.innerHTML = employees.map(emp => `
        <tr>
            <td><strong style="color: var(--primary-light);">${emp.empId}</strong></td>
            <td>
                <div class="user-cell">
                    <div class="user-avatar">${emp.avatar || getInitials(emp.fullName)}</div>
                    <div>
                        <a href="employee-details.html?id=${emp.id}" class="user-meta-name">${emp.fullName}</a>
                        <span class="user-meta-email">${emp.email}</span>
                    </div>
                </div>
            </td>
            <td>${emp.phone}</td>
            <td>${emp.departmentName}</td>
            <td>${emp.designation}</td>
            <td><span class="badge ${getStatusBadgeClass(emp.status)}"><span class="badge-dot"></span>${emp.status}</span></td>
            <td><span style="font-size: 0.8125rem; color: var(--text-muted);">${emp.currentTask || 'No active task'}</span></td>
            <td>${emp.joiningDate}</td>
            <td style="text-align: right;">
                <div style="display: inline-flex; gap: 0.375rem;">
                    <a href="employee-details.html?id=${emp.id}" class="btn btn-secondary btn-sm" title="View Profile">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                    </a>
                    <button class="btn btn-secondary btn-sm" onclick="onEditEmployee(${emp.id})" title="Edit Employee">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                    </button>
                    <button class="btn btn-secondary btn-sm" style="color: var(--danger);" onclick="onDeleteEmployee(${emp.id}, '${emp.fullName}')" title="Delete Employee">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                    </button>
                </div>
            </td>
        </tr>
    `).join("");
}

function setupEventListeners() {
    // Filters & Search
    document.getElementById("empSearchInput")?.addEventListener("input", debounce(() => loadEmployees(), 300));
    document.getElementById("empDeptFilter")?.addEventListener("change", () => loadEmployees());
    document.getElementById("empStatusFilter")?.addEventListener("change", () => loadEmployees());

    // Open Add Modal
    document.getElementById("openAddEmpBtn")?.addEventListener("click", () => {
        document.getElementById("employeeForm").reset();
        document.getElementById("empIdField").value = "";
        document.getElementById("empModalTitle").textContent = "Add New Employee";
        // Default random Emp ID generator for convenience
        document.getElementById("empCode").value = "EMP-" + Math.floor(1000 + Math.random() * 9000);
        openModal("employeeModal");
    });

    // Submit Employee Form
    document.getElementById("employeeForm")?.addEventListener("submit", async (e) => {
        e.preventDefault();
        const id = document.getElementById("empIdField").value;
        const deptId = document.getElementById("empFormDepartment").value;
        const deptObj = allDepartments.find(d => d.id == deptId);
        
        const payload = {
            empId: document.getElementById("empCode").value,
            fullName: document.getElementById("empFullName").value,
            email: document.getElementById("empEmail").value,
            phone: document.getElementById("empPhone").value,
            departmentId: parseInt(deptId),
            departmentName: deptObj ? deptObj.name : "Engineering",
            designation: document.getElementById("empDesignation").value,
            joiningDate: document.getElementById("empJoiningDate").value,
            managerId: document.getElementById("empFormManager").value || null,
            status: document.getElementById("empFormStatus").value,
            avatar: getInitials(document.getElementById("empFullName").value)
        };

        if (id) {
            await api.updateEmployee(id, payload);
            showToast("Employee record updated successfully.");
        } else {
            await api.createEmployee(payload);
            showToast("New employee added successfully.");
        }

        closeModal("employeeModal");
        await loadEmployees();
    });
}

async function onEditEmployee(id) {
    const emp = await api.getEmployeeById(id);
    if (!emp) return;

    document.getElementById("empIdField").value = emp.id;
    document.getElementById("empCode").value = emp.empId;
    document.getElementById("empFullName").value = emp.fullName;
    document.getElementById("empEmail").value = emp.email;
    document.getElementById("empPhone").value = emp.phone;
    document.getElementById("empFormDepartment").value = emp.departmentId;
    document.getElementById("empDesignation").value = emp.designation;
    document.getElementById("empJoiningDate").value = emp.joiningDate;
    document.getElementById("empFormManager").value = emp.managerId || "";
    document.getElementById("empFormStatus").value = emp.status;

    document.getElementById("empModalTitle").textContent = "Edit Employee Record";
    openModal("employeeModal");
}

function onDeleteEmployee(id, name) {
    showConfirmDialog(
        "Delete Employee Record",
        `Are you sure you want to delete ${name}? This action cannot be undone.`,
        async () => {
            await api.deleteEmployee(id);
            showToast(`Employee ${name} deleted successfully.`, "danger");
            await loadEmployees();
        }
    );
}

function getInitials(name) {
    if (!name) return "EP";
    return name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2);
}

function getStatusBadgeClass(status) {
    switch (status) {
        case 'Active':
        case 'Working': return 'badge-success';
        case 'On Leave': return 'badge-warning';
        case 'Inactive': return 'badge-danger';
        default: return 'badge-secondary';
    }
}

function debounce(fn, delay) {
    let timeout;
    return (...args) => {
        clearTimeout(timeout);
        timeout = setTimeout(() => fn(...args), delay);
    };
}
