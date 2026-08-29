/**
 * Centralized Initial Mock Data Store for Stage 1 Frontend & Fallback Mode
 */

const initialData = {
    departments: [
        { id: 1, name: "Engineering & IT", managerId: 1, managerName: "Sarah Jenkins", employeeCount: 42, description: "Core software development, infrastructure, and technical operations." },
        { id: 2, name: "Human Resources", managerId: 2, managerName: "Michael Chang", employeeCount: 12, description: "Talent acquisition, employee relations, payroll, and corporate policies." },
        { id: 3, name: "Marketing & Growth", managerId: 3, managerName: "Elena Rostova", employeeCount: 18, description: "Brand strategy, digital marketing, public relations, and content operations." },
        { id: 4, name: "Finance & Accounting", managerId: 4, managerName: "David Miller", employeeCount: 15, description: "Financial planning, auditing, budgeting, and revenue assurance." },
        { id: 5, name: "Sales & Partnerships", managerId: 5, managerName: "James Wilson", employeeCount: 25, description: "Enterprise sales, client relationship management, and business growth." },
        { id: 6, name: "Product Design", managerId: 6, managerName: "Amanda Vance", employeeCount: 16, description: "User experience research, UI design, product prototyping, and brand identity." }
    ],
    employees: [
        { id: 1, empId: "EMP-1001", fullName: "Sarah Jenkins", email: "s.jenkins@acmecorp.com", phone: "+1 (555) 234-5678", departmentId: 1, departmentName: "Engineering & IT", designation: "VP of Engineering", status: "Active", joiningDate: "2021-03-15", managerId: null, managerName: "N/A", currentTask: "Q3 Architecture Review", avatar: "SJ" },
        { id: 2, empId: "EMP-1002", fullName: "Michael Chang", email: "m.chang@acmecorp.com", phone: "+1 (555) 345-6789", departmentId: 2, departmentName: "Human Resources", designation: "HR Director", status: "Active", joiningDate: "2020-06-01", managerId: null, managerName: "N/A", currentTask: "Annual Benefits Renewal", avatar: "MC" },
        { id: 3, empId: "EMP-1003", fullName: "Elena Rostova", email: "e.rostova@acmecorp.com", phone: "+1 (555) 456-7890", departmentId: 3, departmentName: "Marketing & Growth", designation: "CMO", status: "Working", joiningDate: "2021-01-10", managerId: null, managerName: "N/A", currentTask: "Global Rebrand Campaign", avatar: "ER" },
        { id: 4, empId: "EMP-1004", fullName: "David Miller", email: "d.miller@acmecorp.com", phone: "+1 (555) 567-8901", departmentId: 4, departmentName: "Finance & Accounting", designation: "Finance Manager", status: "Active", joiningDate: "2019-11-20", managerId: null, managerName: "N/A", currentTask: "Q2 Audit Compliance", avatar: "DM" },
        { id: 5, empId: "EMP-1005", fullName: "James Wilson", email: "j.wilson@acmecorp.com", phone: "+1 (555) 678-9012", departmentId: 5, departmentName: "Sales & Partnerships", designation: "Sales VP", status: "Working", joiningDate: "2022-02-01", managerId: null, managerName: "N/A", currentTask: "Enterprise Contract Negotiations", avatar: "JW" },
        { id: 6, empId: "EMP-1006", fullName: "Amanda Vance", email: "a.vance@acmecorp.com", phone: "+1 (555) 789-0123", departmentId: 6, departmentName: "Product Design", designation: "Head of Product Design", status: "Active", joiningDate: "2021-08-15", managerId: null, managerName: "N/A", currentTask: "Design System 2.0 Specs", avatar: "AV" },
        { id: 7, empId: "EMP-1007", fullName: "Robert Taylor", email: "r.taylor@acmecorp.com", phone: "+1 (555) 890-1234", departmentId: 1, departmentName: "Engineering & IT", designation: "Senior Backend Lead", status: "Working", joiningDate: "2022-05-12", managerId: 1, managerName: "Sarah Jenkins", currentTask: "REST API Database Indexing", avatar: "RT" },
        { id: 8, empId: "EMP-1008", fullName: "Emily Davis", email: "e.davis@acmecorp.com", phone: "+1 (555) 901-2345", departmentId: 1, departmentName: "Engineering & IT", designation: "Frontend Engineer", status: "On Leave", joiningDate: "2023-01-20", managerId: 1, managerName: "Sarah Jenkins", currentTask: "Dashboard Chart Widget", avatar: "ED" },
        { id: 9, empId: "EMP-1009", fullName: "Alex Rivera", email: "a.rivera@acmecorp.com", phone: "+1 (555) 012-3456", departmentId: 6, departmentName: "Product Design", designation: "UI/UX Designer", status: "Active", joiningDate: "2023-03-01", managerId: 6, managerName: "Amanda Vance", currentTask: "Employee Detail Wireframes", avatar: "AR" },
        { id: 10, empId: "EMP-1010", fullName: "Jessica Martinez", email: "j.martinez@acmecorp.com", phone: "+1 (555) 123-4567", departmentId: 2, departmentName: "Human Resources", designation: "Talent Acquisition Specialist", status: "Working", joiningDate: "2022-09-10", managerId: 2, managerName: "Michael Chang", currentTask: "Q3 Engineering Recruitment", avatar: "JM" },
        { id: 11, empId: "EMP-1011", fullName: "Daniel Kim", email: "d.kim@acmecorp.com", phone: "+1 (555) 234-5679", departmentId: 4, departmentName: "Finance & Accounting", designation: "Senior Accountant", status: "Active", joiningDate: "2021-11-05", managerId: 4, managerName: "David Miller", currentTask: "Payroll Run Processing", avatar: "DK" },
        { id: 12, empId: "EMP-1012", fullName: "Sophia Patel", email: "s.patel@acmecorp.com", phone: "+1 (555) 345-6780", departmentId: 3, departmentName: "Marketing & Growth", designation: "Content Strategist", status: "On Leave", joiningDate: "2023-04-18", managerId: 3, managerName: "Elena Rostova", currentTask: "Monthly Tech Newsletter", avatar: "SP" }
    ],
    tasks: [
        { id: 101, title: "REST API Database Indexing", description: "Optimize SQL queries and add composite indexes to high-frequency tables.", assignedTo: 7, employeeName: "Robert Taylor", departmentId: 1, priority: "High", startDate: "2026-08-01", deadline: "2026-08-12", progress: 75, status: "In Progress" },
        { id: 102, title: "Dashboard Chart Widget", description: "Implement real-time responsive analytics summary charts.", assignedTo: 8, employeeName: "Emily Davis", departmentId: 1, priority: "Medium", startDate: "2026-08-03", deadline: "2026-08-15", progress: 40, status: "In Progress" },
        { id: 103, title: "Employee Detail Wireframes", description: "Design clean tabbed layout specs for employee detailed view.", assignedTo: 9, employeeName: "Alex Rivera", departmentId: 6, priority: "High", startDate: "2026-08-05", deadline: "2026-08-10", progress: 90, status: "In Progress" },
        { id: 104, title: "Q3 Engineering Recruitment", description: "Source and screen candidates for 5 open senior backend developer positions.", assignedTo: 10, employeeName: "Jessica Martinez", departmentId: 2, priority: "High", startDate: "2026-07-25", deadline: "2026-08-20", progress: 60, status: "In Progress" },
        { id: 105, title: "Payroll Run Processing", description: "Verify time sheets and execute mid-month payroll distribution.", assignedTo: 11, employeeName: "Daniel Kim", departmentId: 4, priority: "High", startDate: "2026-08-05", deadline: "2026-08-08", progress: 100, status: "Completed" },
        { id: 106, title: "Global Rebrand Campaign", description: "Finalize press release, social media collateral, and brand portal launch.", assignedTo: 3, employeeName: "Elena Rostova", departmentId: 3, priority: "Medium", startDate: "2026-07-15", deadline: "2026-08-30", progress: 50, status: "In Progress" },
        { id: 107, title: "Annual Benefits Renewal", description: "Negotiate corporate medical and dental policies with vendors.", assignedTo: 2, employeeName: "Michael Chang", departmentId: 2, priority: "Low", startDate: "2026-08-10", deadline: "2026-09-01", progress: 10, status: "Not Started" }
    ],
    attendance: [
        { id: 501, employeeId: 1, employeeName: "Sarah Jenkins", empId: "EMP-1001", date: "2026-08-07", checkIn: "08:52 AM", checkOut: "05:30 PM", workingHours: "8h 38m", status: "Present" },
        { id: 502, employeeId: 2, employeeName: "Michael Chang", empId: "EMP-1002", date: "2026-08-07", checkIn: "09:05 AM", checkOut: "05:45 PM", workingHours: "8h 40m", status: "Present" },
        { id: 503, employeeId: 3, employeeName: "Elena Rostova", empId: "EMP-1003", date: "2026-08-07", checkIn: "09:28 AM", checkOut: "06:00 PM", workingHours: "8h 32m", status: "Late" },
        { id: 504, employeeId: 4, employeeName: "David Miller", empId: "EMP-1004", date: "2026-08-07", checkIn: "08:45 AM", checkOut: "05:15 PM", workingHours: "8h 30m", status: "Present" },
        { id: 505, employeeId: 7, employeeName: "Robert Taylor", empId: "EMP-1007", date: "2026-08-07", checkIn: "09:00 AM", checkOut: "05:30 PM", workingHours: "8h 30m", status: "Present" },
        { id: 506, employeeId: 8, employeeName: "Emily Davis", empId: "EMP-1008", date: "2026-08-07", checkIn: "-", checkOut: "-", workingHours: "0h 00m", status: "Absent" },
        { id: 507, employeeId: 9, employeeName: "Alex Rivera", empId: "EMP-1009", date: "2026-08-07", checkIn: "09:12 AM", checkOut: "01:30 PM", workingHours: "4h 18m", status: "Half Day" },
        { id: 508, employeeId: 10, employeeName: "Jessica Martinez", empId: "EMP-1010", date: "2026-08-07", checkIn: "08:58 AM", checkOut: "05:25 PM", workingHours: "8h 27m", status: "Present" }
    ],
    leaveRequests: [
        { id: 901, employeeId: 8, employeeName: "Emily Davis", empId: "EMP-1008", departmentName: "Engineering & IT", leaveType: "Sick Leave", fromDate: "2026-08-07", toDate: "2026-08-09", reason: "Fever and medical rest advised by doctor.", status: "Approved" },
        { id: 902, employeeId: 12, employeeName: "Sophia Patel", empId: "EMP-1012", departmentName: "Marketing & Growth", leaveType: "Casual Leave", fromDate: "2026-08-06", toDate: "2026-08-08", reason: "Family event and personal travel.", status: "Approved" },
        { id: 903, employeeId: 7, employeeName: "Robert Taylor", empId: "EMP-1007", departmentName: "Engineering & IT", leaveType: "Paid Leave", fromDate: "2026-08-20", toDate: "2026-08-25", reason: "Annual vacation.", status: "Pending" },
        { id: 904, employeeId: 11, employeeName: "Daniel Kim", empId: "EMP-1011", departmentName: "Finance & Accounting", leaveType: "Casual Leave", fromDate: "2026-08-14", toDate: "2026-08-14", reason: "Home maintenance appointment.", status: "Pending" }
    ]
};

// LocalStorage Persistence Helper for Stage 1 Mock Operation
class MockStore {
    constructor() {
        if (!localStorage.getItem("ems_data_initialized")) {
            this.saveData(initialData);
            localStorage.setItem("ems_data_initialized", "true");
        }
    }

    getData() {
        return JSON.parse(localStorage.getItem("ems_mock_db")) || initialData;
    }

    saveData(data) {
        localStorage.setItem("ems_mock_db", JSON.stringify(data));
    }

    get(collection) {
        return this.getData()[collection] || [];
    }

    getById(collection, id) {
        return this.get(collection).find(item => item.id == id);
    }

    add(collection, item) {
        const data = this.getData();
        item.id = Date.now();
        if (!data[collection]) data[collection] = [];
        data[collection].unshift(item);
        this.saveData(data);
        return item;
    }

    update(collection, id, updatedFields) {
        const data = this.getData();
        const list = data[collection] || [];
        const index = list.findIndex(item => item.id == id);
        if (index !== -1) {
            list[index] = { ...list[index], ...updatedFields };
            this.saveData(data);
            return list[index];
        }
        return null;
    }

    delete(collection, id) {
        const data = this.getData();
        if (data[collection]) {
            data[collection] = data[collection].filter(item => item.id != id);
            this.saveData(data);
            return true;
        }
        return false;
    }
}

const mockStore = new MockStore();
