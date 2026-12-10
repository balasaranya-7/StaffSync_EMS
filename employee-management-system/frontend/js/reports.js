/**
 * Reports & Analytics Visualizer & Export Helper
 */

document.addEventListener("DOMContentLoaded", async () => {
    await renderReportCharts();
    setupReportActions();
});

async function renderReportCharts() {
    const reportData = await api.getReportData();
    if (!reportData || !window.Chart) return;

    // 1. Department Distribution Bar Chart
    const ctxDept = document.getElementById("reportDeptChart");
    if (ctxDept) {
        new Chart(ctxDept, {
            type: 'bar',
            data: {
                labels: reportData.departments.map(d => d.name),
                datasets: [{
                    label: 'Employees',
                    data: reportData.departments.map(d => d.count),
                    backgroundColor: '#8D3A3C',
                    borderRadius: 4
                }]
            },
            options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
        });
    }

    // 2. Task Completion Pie Chart
    const ctxTask = document.getElementById("reportTaskChart");
    if (ctxTask) {
        new Chart(ctxTask, {
            type: 'pie',
            data: {
                labels: ['Completed', 'In Progress', 'Not Started'],
                datasets: [{
                    data: [
                        reportData.taskCompletion.completed,
                        reportData.taskCompletion.inProgress,
                        reportData.taskCompletion.notStarted
                    ],
                    backgroundColor: ['#7B694E', '#8D3A3C', '#C6B39A']
                }]
            },
            options: { responsive: true, maintainAspectRatio: false }
        });
    }

    // 3. Attendance Ratio Doughnut
    const ctxAtt = document.getElementById("reportAttendanceChart");
    if (ctxAtt) {
        new Chart(ctxAtt, {
            type: 'doughnut',
            data: {
                labels: ['Present', 'Absent', 'Late', 'Half Day'],
                datasets: [{
                    data: [
                        reportData.attendanceStats.present,
                        reportData.attendanceStats.absent,
                        reportData.attendanceStats.late,
                        reportData.attendanceStats.halfDay
                    ],
                    backgroundColor: ['#7B694E', '#280B0F', '#8D3A3C', '#C6B39A']
                }]
            },
            options: { responsive: true, maintainAspectRatio: false }
        });
    }

    // 4. Leave Status Bar Chart
    const ctxLeave = document.getElementById("reportLeaveChart");
    if (ctxLeave) {
        new Chart(ctxLeave, {
            type: 'bar',
            data: {
                labels: ['Approved', 'Pending', 'Rejected'],
                datasets: [{
                    label: 'Leave Applications',
                    data: [
                        reportData.leaveStats.approved,
                        reportData.leaveStats.pending,
                        reportData.leaveStats.rejected
                    ],
                    backgroundColor: ['#7B694E', '#C6B39A', '#8D3A3C'],
                    borderRadius: 4
                }]
            },
            options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
        });
    }
}

function setupReportActions() {
    document.getElementById("printReportBtn")?.addEventListener("click", () => {
        window.print();
    });

    document.getElementById("exportReportBtn")?.addEventListener("click", async () => {
        const empRes = await api.getEmployees();
        const employees = empRes.data || [];
        
        let csvContent = "data:text/csv;charset=utf-8,";
        csvContent += "Emp ID,Full Name,Email,Phone,Department,Designation,Status,Joining Date\n";

        employees.forEach(e => {
            csvContent += `"${e.empId}","${e.fullName}","${e.email}","${e.phone}","${e.departmentName}","${e.designation}","${e.status}","${e.joiningDate}"\n`;
        });

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `Employee_Report_${new Date().toISOString().split("T")[0]}.csv`);
        document.body.appendChild(link);
        link.click();
        link.remove();
        showToast("Employee report exported as CSV.");
    });
}
