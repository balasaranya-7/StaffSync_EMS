/**
 * Task Management Module Logic
 */

let allEmployeesList = [];

document.addEventListener("DOMContentLoaded", async () => {
    await loadEmployeesSelect();
    await loadTasks();
    setupEventListeners();
});

async function loadEmployeesSelect() {
    const empRes = await api.getEmployees();
    allEmployeesList = empRes.data || [];
    const select = document.getElementById("taskAssignee");
    if (select) {
        select.innerHTML = `<option value="">Select Employee</option>` +
            allEmployeesList.map(e => `<option value="${e.id}">${e.fullName} (${e.departmentName})</option>`).join("");
    }
}

async function loadTasks() {
    const searchVal = document.getElementById("taskSearchInput")?.value || "";
    const priorityVal = document.getElementById("taskPriorityFilter")?.value || "";
    const statusVal = document.getElementById("taskStatusFilter")?.value || "";

    const res = await api.getTasks({
        search: searchVal,
        priority: priorityVal,
        status: statusVal
    });

    const tasks = res.data || [];
    renderTasksTable(tasks);
}

function renderTasksTable(tasks) {
    const tbody = document.getElementById("tasksTableBody");
    if (!tbody) return;

    if (tasks.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--text-muted); padding: 2rem;">No matching tasks found.</td></tr>`;
        return;
    }

    tbody.innerHTML = tasks.map(t => `
        <tr>
            <td>
                <strong style="color: var(--text-main); font-size: 0.9375rem;">${t.title}</strong>
                <div style="font-size: 0.75rem; color: var(--text-muted);">${t.description || 'No description'}</div>
            </td>
            <td>
                <a href="employee-details.html?id=${t.assignedTo}" style="font-weight: 600; color: var(--text-main);">${t.employeeName}</a>
            </td>
            <td><span class="badge ${getPriorityBadgeClass(t.priority)}">${t.priority}</span></td>
            <td style="font-size: 0.8125rem;">
                <div>Start: ${t.startDate}</div>
                <div style="color: var(--text-muted);">Due: ${t.deadline}</div>
            </td>
            <td style="width: 140px;">
                <div style="font-size: 0.75rem; color: var(--text-muted); margin-bottom: 2px;">${t.progress}%</div>
                <div class="progress-bar-bg">
                    <div class="progress-bar-fill ${t.progress === 100 ? 'success' : ''}" style="width: ${t.progress}%;"></div>
                </div>
            </td>
            <td><span class="badge ${getStatusBadgeClass(t.status)}"><span class="badge-dot"></span>${t.status}</span></td>
            <td style="text-align: right;">
                <button class="btn btn-secondary btn-sm" onclick="onEditTask(${t.id})">Edit</button>
                <button class="btn btn-secondary btn-sm" style="color: var(--danger);" onclick="onDeleteTask(${t.id}, '${t.title}')">Delete</button>
            </td>
        </tr>
    `).join("");
}

function setupEventListeners() {
    document.getElementById("taskSearchInput")?.addEventListener("input", () => loadTasks());
    document.getElementById("taskPriorityFilter")?.addEventListener("change", () => loadTasks());
    document.getElementById("taskStatusFilter")?.addEventListener("change", () => loadTasks());

    const range = document.getElementById("taskProgress");
    if (range) {
        range.addEventListener("input", (e) => {
            document.getElementById("progressVal").textContent = `${e.target.value}%`;
        });
    }

    document.getElementById("openAddTaskBtn")?.addEventListener("click", () => {
        document.getElementById("taskForm").reset();
        document.getElementById("taskIdField").value = "";
        document.getElementById("progressVal").textContent = "0%";
        document.getElementById("taskModalTitle").textContent = "Assign New Task";
        openModal("taskModal");
    });

    document.getElementById("taskForm")?.addEventListener("submit", async (e) => {
        e.preventDefault();
        const id = document.getElementById("taskIdField").value;
        const empId = document.getElementById("taskAssignee").value;
        const empObj = allEmployeesList.find(e => e.id == empId);

        const payload = {
            title: document.getElementById("taskTitle").value,
            description: document.getElementById("taskDescription").value,
            assignedTo: parseInt(empId),
            employeeName: empObj ? empObj.fullName : "Employee",
            departmentId: empObj ? empObj.departmentId : 1,
            departmentName: empObj ? empObj.departmentName : "Engineering",
            priority: document.getElementById("taskPriority").value,
            status: document.getElementById("taskStatus").value,
            startDate: document.getElementById("taskStartDate").value,
            deadline: document.getElementById("taskDeadline").value,
            progress: parseInt(document.getElementById("taskProgress").value)
        };

        if (id) {
            await api.updateTask(id, payload);
            showToast("Task updated successfully.");
        } else {
            await api.createTask(payload);
            showToast("New task assigned successfully.");
        }

        closeModal("taskModal");
        await loadTasks();
    });
}

async function onEditTask(id) {
    const res = await api.getTasks();
    const task = (res.data || []).find(t => t.id == id);
    if (!task) return;

    document.getElementById("taskIdField").value = task.id;
    document.getElementById("taskTitle").value = task.title;
    document.getElementById("taskAssignee").value = task.assignedTo;
    document.getElementById("taskDescription").value = task.description || "";
    document.getElementById("taskPriority").value = task.priority;
    document.getElementById("taskStatus").value = task.status;
    document.getElementById("taskStartDate").value = task.startDate;
    document.getElementById("taskDeadline").value = task.deadline;
    document.getElementById("taskProgress").value = task.progress;
    document.getElementById("progressVal").textContent = `${task.progress}%`;

    document.getElementById("taskModalTitle").textContent = "Edit Task Assignment";
    openModal("taskModal");
}

function onDeleteTask(id, title) {
    showConfirmDialog(
        "Delete Task",
        `Are you sure you want to remove the task "${title}"?`,
        async () => {
            await api.deleteTask(id);
            showToast("Task deleted.", "danger");
            await loadTasks();
        }
    );
}

function getPriorityBadgeClass(p) {
    if (p === "High") return "badge-danger";
    if (p === "Medium") return "badge-warning";
    return "badge-secondary";
}

function getStatusBadgeClass(status) {
    switch (status) {
        case 'Completed': return 'badge-success';
        case 'In Progress': return 'badge-warning';
        case 'Not Started': return 'badge-secondary';
        default: return 'badge-secondary';
    }
}
