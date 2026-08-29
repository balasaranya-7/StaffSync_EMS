/**
 * Departments Page Manager
 */

let allEmployeesList = [];

document.addEventListener("DOMContentLoaded", async () => {
    await loadEmployeesForManagerSelect();
    await loadDepartments();
    setupEventListeners();
});

async function loadEmployeesForManagerSelect() {
    const empRes = await api.getEmployees();
    allEmployeesList = empRes.data || [];
    const select = document.getElementById("deptManager");
    if (select) {
        select.innerHTML = `<option value="">Select Manager</option>` +
            allEmployeesList.map(e => `<option value="${e.fullName}">${e.fullName} (${e.designation})</option>`).join("");
    }
}

async function loadDepartments() {
    const res = await api.getDepartments();
    const depts = res.data || [];
    renderDepartments(depts);
}

function renderDepartments(depts) {
    const grid = document.getElementById("departmentsGrid");
    if (!grid) return;

    if (depts.length === 0) {
        grid.innerHTML = `<p style="color: var(--text-muted);">No departments configured.</p>`;
        return;
    }

    grid.innerHTML = depts.map(d => `
        <div class="card" style="margin-bottom: 0;">
            <div class="card-header" style="background-color: var(--primary-subtle);">
                <div>
                    <h3 class="card-title" style="color: var(--primary); font-size: 1.125rem;">${d.name}</h3>
                    <span style="font-size: 0.75rem; color: var(--text-muted); font-weight: 500;">Lead: ${d.managerName || 'Unassigned'}</span>
                </div>
                <span class="badge badge-info" style="font-size: 0.8125rem;">${d.employeeCount || 0} Members</span>
            </div>
            <div class="card-body">
                <p style="font-size: 0.875rem; color: var(--text-muted); min-height: 48px; margin-bottom: 1.25rem;">${d.description || 'No description provided.'}</p>
                
                <div style="display: flex; align-items: center; justify-content: space-between; pt-3; border-top: 1px solid var(--border-color);">
                    <a href="employees.html?departmentId=${d.id}" class="btn btn-secondary btn-sm">View Members</a>
                    <div style="display: flex; gap: 0.375rem;">
                        <button class="btn btn-secondary btn-sm" onclick="onEditDept(${d.id})">Edit</button>
                        <button class="btn btn-secondary btn-sm" style="color: var(--danger);" onclick="onDeleteDept(${d.id}, '${d.name}')">Delete</button>
                    </div>
                </div>
            </div>
        </div>
    `).join("");
}

function setupEventListeners() {
    document.getElementById("openAddDeptBtn")?.addEventListener("click", () => {
        document.getElementById("deptForm").reset();
        document.getElementById("deptIdField").value = "";
        document.getElementById("deptModalTitle").textContent = "Add Department";
        openModal("deptModal");
    });

    document.getElementById("deptForm")?.addEventListener("submit", async (e) => {
        e.preventDefault();
        const id = document.getElementById("deptIdField").value;
        const managerName = document.getElementById("deptManager").value;
        const mgrObj = allEmployeesList.find(e => e.fullName === managerName);

        const payload = {
            name: document.getElementById("deptName").value,
            managerName: managerName,
            managerId: mgrObj ? mgrObj.id : null,
            description: document.getElementById("deptDescription").value,
            employeeCount: 0
        };

        if (id) {
            await api.updateDepartment(id, payload);
            showToast("Department updated successfully.");
        } else {
            await api.createDepartment(payload);
            showToast("New department created successfully.");
        }

        closeModal("deptModal");
        await loadDepartments();
    });
}

async function onEditDept(id) {
    const res = await api.getDepartments();
    const dept = (res.data || []).find(d => d.id == id);
    if (!dept) return;

    document.getElementById("deptIdField").value = dept.id;
    document.getElementById("deptName").value = dept.name;
    document.getElementById("deptManager").value = dept.managerName || "";
    document.getElementById("deptDescription").value = dept.description || "";

    document.getElementById("deptModalTitle").textContent = "Edit Department";
    openModal("deptModal");
}

function onDeleteDept(id, name) {
    showConfirmDialog(
        "Delete Department",
        `Are you sure you want to delete ${name}?`,
        async () => {
            await api.deleteDepartment(id);
            showToast(`Department ${name} removed.`, "danger");
            await loadDepartments();
        }
    );
}
