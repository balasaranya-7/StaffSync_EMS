/**
 * Dashboard Logic & Chart Visualizer
 */

document.addEventListener("DOMContentLoaded", async () => {
    await loadDashboardStats();
    await initDashboardCharts();
    await loadRecentTables();
});

async function loadDashboardStats() {
    const stats = await api.getDashboardStats();
    if (!stats) return;

    document.getElementById("statTotalEmployees").textContent = stats.totalEmployees || 0;
    document.getElementById("statPresentToday").textContent = stats.presentToday || 0;
    document.getElementById("statOnLeave").textContent = stats.onLeave || 0;
    document.getElementById("statDepartments").textContent = stats.totalDepartments || 0;
    
    document.getElementById("statActiveTasks").textContent = stats.activeTasks || 0;
    document.getElementById("statCompletedTasks").textContent = stats.completedTasks || 0;
    document.getElementById("statPendingLeave").textContent = stats.pendingApprovals || 0;
}

async function initDashboardCharts() {
    const reports = await api.getReportData();
    if (!reports) return;

    // 1. Department Distribution Chart
    const ctxDept = document.getElementById("chartDepartmentDist");
    if (ctxDept && window.Chart) {
        const labels = reports.departments.map(d => d.name);
        const data = reports.departments.map(d => d.count);

        new Chart(ctxDept, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Employees',
                    data: data,
                    backgroundColor: '#8D3A3C',
                    borderRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    y: { beginAtZero: true, grid: { color: '#C6B39A' } },
                    x: { grid: { display: false } }
                }
            }
        });
    }

    // 2. Attendance Overview Doughnut Chart
    const ctxAtt = document.getElementById("chartAttendance");
    if (ctxAtt && window.Chart) {
        new Chart(ctxAtt, {
            type: 'doughnut',
            data: {
                labels: ['Present', 'Absent', 'Late', 'Half Day'],
                datasets: [{
                    data: [
                        reports.attendanceStats.present,
                        reports.attendanceStats.absent,
                        reports.attendanceStats.late,
                        reports.attendanceStats.halfDay
                    ],
                    backgroundColor: ['#7B694E', '#280B0F', '#8D3A3C', '#C6B39A']
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'right' }
                }
            }
        });
    }
}

async function loadRecentTables() {
    const employeesRes = await api.getEmployees();
    const employees = (employeesRes.data || []).slice(0, 5);

    const empTable = document.getElementById("recentEmployeesTable");
    if (empTable) {
        empTable.innerHTML = employees.map(emp => `
            <tr>
                <td>
                    <div class="user-cell">
                        <div class="user-avatar">${emp.avatar || 'EMP'}</div>
                        <div>
                            <a href="employee-details.html?id=${emp.id}" class="user-meta-name">${emp.fullName}</a>
                            <span class="user-meta-email">${emp.empId}</span>
                        </div>
                    </div>
                </td>
                <td>${emp.departmentName}</td>
                <td><span class="badge ${getStatusBadgeClass(emp.status)}"><span class="badge-dot"></span>${emp.status}</span></td>
                <td>${emp.joiningDate}</td>
            </tr>
        `).join("");
    }

    const leaveRes = await api.getLeaveRequests();
    const leaves = (leaveRes.data || []).slice(0, 5);
    const leaveTable = document.getElementById("recentLeaveTable");
    if (leaveTable) {
        leaveTable.innerHTML = leaves.map(l => `
            <tr>
                <td>
                    <strong>${l.employeeName}</strong>
                    <div class="user-meta-email">${l.departmentName}</div>
                </td>
                <td>${l.leaveType}</td>
                <td>${l.fromDate} to ${l.toDate}</td>
                <td><span class="badge ${getStatusBadgeClass(l.status)}"><span class="badge-dot"></span>${l.status}</span></td>
            </tr>
        `).join("");
    }
}

function getStatusBadgeClass(status) {
    switch (status) {
        case 'Active':
        case 'Working':
        case 'Present':
        case 'Approved':
        case 'Completed':
            return 'badge-success';
        case 'On Leave':
        case 'Late':
        case 'Pending':
        case 'In Progress':
            return 'badge-warning';
        case 'Inactive':
        case 'Absent':
        case 'Rejected':
            return 'badge-danger';
        default:
            return 'badge-secondary';
    }
}
