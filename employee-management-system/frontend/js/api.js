/**
 * Centralized API Layer
 * Connects Frontend UI to Express Backend REST APIs
 * Provides fallback to Local Mock Store when offline or during STAGE 1 testing.
 */

const API_BASE_URL = "http://localhost:5000/api";
let USE_LIVE_API = true; // Auto-fallback if server is unreachable

class ApiService {
    async request(endpoint, options = {}) {
        if (!USE_LIVE_API) {
            return null; // Fallback handled by individual API callers
        }
        try {
            const response = await fetch(`${API_BASE_URL}${endpoint}`, {
                headers: {
                    "Content-Type": "application/json",
                    ...options.headers
                },
                ...options
            });
            if (!response.ok) {
                const errorData = await response.json().catch(() => ({ message: response.statusText }));
                throw new Error(errorData.message || "Network request failed");
            }
            return await response.json();
        } catch (err) {
            console.warn(`Live API call to ${endpoint} failed or unreachable. Falling back to local data store.`, err.message);
            return null; // Signals fallback
        }
    }

    // Dashboard Stats
    async getDashboardStats() {
        const liveData = await this.request("/dashboard/stats");
        if (liveData) return liveData;

        // Fallback calculations from mock data
        const employees = mockStore.get("employees");
        const departments = mockStore.get("departments");
        const tasks = mockStore.get("tasks");
        const attendance = mockStore.get("attendance");
        const leaveRequests = mockStore.get("leaveRequests");

        return {
            totalEmployees: employees.length,
            presentToday: attendance.filter(a => a.status === "Present" || a.status === "Late").length,
            onLeave: employees.filter(e => e.status === "On Leave").length,
            totalDepartments: departments.length,
            activeTasks: tasks.filter(t => t.status === "In Progress").length,
            completedTasks: tasks.filter(t => t.status === "Completed").length,
            pendingApprovals: leaveRequests.filter(l => l.status === "Pending").length,
            recentHires: employees.slice(0, 5)
        };
    }

    // Employees API
    async getEmployees(params = {}) {
        let queryString = new URLSearchParams(params).toString();
        if (queryString) queryString = "?" + queryString;
        
        const liveData = await this.request(`/employees${queryString}`);
        if (liveData) return liveData;

        let list = mockStore.get("employees");
        if (params.search) {
            const q = params.search.toLowerCase();
            list = list.filter(e => e.fullName.toLowerCase().includes(q) || e.empId.toLowerCase().includes(q) || e.email.toLowerCase().includes(q));
        }
        if (params.departmentId) {
            list = list.filter(e => e.departmentId == params.departmentId);
        }
        if (params.status) {
            list = list.filter(e => e.status === params.status);
        }
        return { data: list, total: list.length };
    }

    async getEmployeeById(id) {
        const liveData = await this.request(`/employees/${id}`);
        if (liveData) return liveData;
        return mockStore.getById("employees", id);
    }

    async createEmployee(employeeData) {
        const liveData = await this.request("/employees", {
            method: "POST",
            body: JSON.stringify(employeeData)
        });
        if (liveData) return liveData;
        return mockStore.add("employees", employeeData);
    }

    async updateEmployee(id, employeeData) {
        const liveData = await this.request(`/employees/${id}`, {
            method: "PUT",
            body: JSON.stringify(employeeData)
        });
        if (liveData) return liveData;
        return mockStore.update("employees", id, employeeData);
    }

    async deleteEmployee(id) {
        const liveData = await this.request(`/employees/${id}`, {
            method: "DELETE"
        });
        if (liveData) return liveData;
        return mockStore.delete("employees", id);
    }

    // Departments API
    async getDepartments() {
        const liveData = await this.request("/departments");
        if (liveData) return liveData;
        return { data: mockStore.get("departments") };
    }

    async createDepartment(data) {
        const liveData = await this.request("/departments", { method: "POST", body: JSON.stringify(data) });
        if (liveData) return liveData;
        return mockStore.add("departments", data);
    }

    async updateDepartment(id, data) {
        const liveData = await this.request(`/departments/${id}`, { method: "PUT", body: JSON.stringify(data) });
        if (liveData) return liveData;
        return mockStore.update("departments", id, data);
    }

    async deleteDepartment(id) {
        const liveData = await this.request(`/departments/${id}`, { method: "DELETE" });
        if (liveData) return liveData;
        return mockStore.delete("departments", id);
    }

    // Tasks API
    async getTasks(params = {}) {
        let queryString = new URLSearchParams(params).toString();
        if (queryString) queryString = "?" + queryString;
        const liveData = await this.request(`/tasks${queryString}`);
        if (liveData) return liveData;

        let list = mockStore.get("tasks");
        if (params.search) {
            const q = params.search.toLowerCase();
            list = list.filter(t => t.title.toLowerCase().includes(q) || t.employeeName.toLowerCase().includes(q));
        }
        if (params.priority) list = list.filter(t => t.priority === params.priority);
        if (params.status) list = list.filter(t => t.status === params.status);
        return { data: list };
    }

    async createTask(data) {
        const liveData = await this.request("/tasks", { method: "POST", body: JSON.stringify(data) });
        if (liveData) return liveData;
        return mockStore.add("tasks", data);
    }

    async updateTask(id, data) {
        const liveData = await this.request(`/tasks/${id}`, { method: "PUT", body: JSON.stringify(data) });
        if (liveData) return liveData;
        return mockStore.update("tasks", id, data);
    }

    async deleteTask(id) {
        const liveData = await this.request(`/tasks/${id}`, { method: "DELETE" });
        if (liveData) return liveData;
        return mockStore.delete("tasks", id);
    }

    // Attendance API
    async getAttendance(params = {}) {
        let queryString = new URLSearchParams(params).toString();
        if (queryString) queryString = "?" + queryString;
        const liveData = await this.request(`/attendance${queryString}`);
        if (liveData) return liveData;

        let list = mockStore.get("attendance");
        if (params.status) list = list.filter(a => a.status === params.status);
        if (params.search) {
            const q = params.search.toLowerCase();
            list = list.filter(a => a.employeeName.toLowerCase().includes(q) || a.empId.toLowerCase().includes(q));
        }
        return { data: list };
    }

    async markAttendance(data) {
        const liveData = await this.request("/attendance", { method: "POST", body: JSON.stringify(data) });
        if (liveData) return liveData;
        return mockStore.add("attendance", data);
    }

    // Leave API
    async getLeaveRequests(params = {}) {
        let queryString = new URLSearchParams(params).toString();
        if (queryString) queryString = "?" + queryString;
        const liveData = await this.request(`/leave${queryString}`);
        if (liveData) return liveData;

        let list = mockStore.get("leaveRequests");
        if (params.status) list = list.filter(l => l.status === params.status);
        return { data: list };
    }

    async createLeaveRequest(data) {
        const liveData = await this.request("/leave", { method: "POST", body: JSON.stringify(data) });
        if (liveData) return liveData;
        return mockStore.add("leaveRequests", data);
    }

    async updateLeaveStatus(id, status) {
        const liveData = await this.request(`/leave/${id}`, { method: "PUT", body: JSON.stringify({ status }) });
        if (liveData) return liveData;
        return mockStore.update("leaveRequests", id, { status });
    }

    // Reports API
    async getReportData() {
        const liveData = await this.request("/reports");
        if (liveData) return liveData;

        const employees = mockStore.get("employees");
        const departments = mockStore.get("departments");
        const tasks = mockStore.get("tasks");
        const attendance = mockStore.get("attendance");
        const leaveRequests = mockStore.get("leaveRequests");

        return {
            departments: departments.map(d => ({ name: d.name, count: employees.filter(e => e.departmentId === d.id).length })),
            attendanceStats: {
                present: attendance.filter(a => a.status === "Present").length,
                absent: attendance.filter(a => a.status === "Absent").length,
                late: attendance.filter(a => a.status === "Late").length,
                halfDay: attendance.filter(a => a.status === "Half Day").length
            },
            taskCompletion: {
                completed: tasks.filter(t => t.status === "Completed").length,
                inProgress: tasks.filter(t => t.status === "In Progress").length,
                notStarted: tasks.filter(t => t.status === "Not Started").length
            },
            leaveStats: {
                approved: leaveRequests.filter(l => l.status === "Approved").length,
                pending: leaveRequests.filter(l => l.status === "Pending").length,
                rejected: leaveRequests.filter(l => l.status === "Rejected").length
            }
        };
    }
}

const api = new ApiService();
