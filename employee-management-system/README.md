# Corporate Employee Management System (EMS)

A complete, professional, centralized Employee Management System built for corporate HR managers and operational executives. It enables management to monitor workforce metrics, department organization, daily attendance, task deliverables, leave approval workflows, and HR analytics in one platform.

---

## Key Features

1. **Executive Dashboard**: Real-time summary metrics for total workforce, present employees, pending leaves, active task progress, and department distribution.
2. **Employee Directory**: Complete CRUD operations for employee records, search, department/status filtering, sorting, pagination, and detailed employee profiles.
3. **Department Management**: Organizational structure tracking, department leads/managers, and employee counts.
4. **Attendance Tracking**: Daily clock-in/out logs, working hours calculation, and status tracking (Present, Absent, Late, Half Day).
5. **Task & Work Assignment**: Project deliverable tracking, employee assignments, progress percentages, priority levels (Low, Medium, High), and completion statuses.
6. **Leave Approval Management**: Employee leave requests (Casual, Sick, Paid, Maternity) and real-time Manager Approve/Reject workflow.
7. **HR Analytics & Reports**: Visual charts powered by Chart.js with CSV report export and print-ready summary views.
8. **System Settings**: Admin credentials, company profile, and notification preferences.

---

## Technology Stack

- **Frontend**: HTML5, Vanilla CSS3 (Custom Corporate Design System), Vanilla JavaScript (ES Modules), Chart.js (via CDN).
- **Backend**: Node.js, Express.js REST API.
- **Database**: MySQL relational database using `mysql2/promise` pool.
- **Protocol**: RESTful HTTP API with JSON body data.

---

## Folder Structure

```
employee-management-system/
│
├── frontend/                     # Modern Corporate UI
│   ├── index.html                # Executive Dashboard
│   ├── employees.html            # Employee Directory & CRUD Table
│   ├── employee-details.html     # Employee Profile View
│   ├── departments.html          # Department List & Cards
│   ├── attendance.html           # Attendance Logs & Status Tracking
│   ├── tasks.html                # Task Assignments & Progress Bar
│   ├── leave.html                # Leave Request & Approval Workflow
│   ├── reports.html              # Analytics & CSV Export
│   ├── settings.html             # System Configuration
│   ├── css/
│   │   └── style.css             # Unified Design System & Typography Rules
│   └── js/
│       ├── api.js                # Centralized REST API Service with Mock Fallback
│       ├── data.js               # Local State & Seed Mock Store for Stage 1
│       ├── components.js         # Navigation, Modals, Toasts & Dialogs
│       ├── dashboard.js          # Dashboard Render Engine & Charts
│       ├── employees.js          # Employee Table Filter, Search & Modal Logic
│       ├── employee-details.js   # Dynamic Profile & Activity Loader
│       ├── departments.js        # Department Operations
│       ├── attendance.js         # Attendance Logger & Counter Updates
│       ├── tasks.js              # Task Progress Updater & Actions
│       ├── leave.js              # Approval Handler & Request Form
│       ├── reports.js            # Analytics Visualizer & Export CSV
│       └── settings.js           # Settings Persistence
│
├── backend/                      # Node.js & Express REST API Server
│   ├── server.js                 # Express Application Entry Point
│   ├── package.json              # Server Dependencies
│   ├── .env                      # Database Credentials & Port Configuration
│   ├── config/
│   │   └── db.js                 # MySQL Connection Pool Setup
│   ├── middleware/
│   │   └── errorHandler.js       # Centralized Error Middleware
│   ├── controllers/              # REST Route Handlers
│   │   ├── employeeController.js
│   │   ├── departmentController.js
│   │   ├── taskController.js
│   │   ├── attendanceController.js
│   │   ├── leaveController.js
│   │   ├── dashboardController.js
│   │   └── reportController.js
│   ├── routes/                   # Express Router Definitions
│   │   ├── employeeRoutes.js
│   │   ├── departmentRoutes.js
│   │   ├── taskRoutes.js
│   │   ├── attendanceRoutes.js
│   │   ├── leaveRoutes.js
│   │   ├── dashboardRoutes.js
│   │   └── reportRoutes.js
│   └── database/                 # SQL DDL & DML Initialization
│       ├── schema.sql            # Database Table Creation Script
│       └── seed.sql              # Initial Sample Records Script
│
└── README.md                     # Project Documentation
```

---

## Database Setup (MySQL)

1. Open MySQL Workbench or MySQL Command Line Client.
2. Run the DDL schema script located at `backend/database/schema.sql`:
   ```sql
   SOURCE backend/database/schema.sql;
   ```
3. Run the sample seed data script located at `backend/database/seed.sql`:
   ```sql
   SOURCE backend/database/seed.sql;
   ```
4. Verify database creation:
   ```sql
   SHOW DATABASES;
   USE employee_db;
   SHOW TABLES;
   ```

---

## How to Configure & Run the Backend

1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install Node.js dependencies:
   ```bash
   npm install
   ```
3. Configure your MySQL credentials in `backend/.env`:
   ```env
   PORT=5000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=employee_db
   ```
4. Start the backend server:
   ```bash
   npm start
   ```
   *The server will start at `http://localhost:5000`.*

---

## How to Run the Frontend

- **Option A (Direct Local View)**: Open `frontend/index.html` directly in your browser.
- **Option B (Served via Express Backend)**: With the backend server running, open `http://localhost:5000` in your web browser.

---

## REST API Endpoints Reference

### Dashboard & Analytics
- `GET /api/dashboard/stats` - Fetch aggregate metrics for dashboard summary cards.
- `GET /api/reports` - Fetch breakdown statistics for charts and reporting.

### Employees
- `GET /api/employees` - List all employees (supports `?search=`, `?departmentId=`, `?status=`).
- `GET /api/employees/:id` - Fetch detailed employee record.
- `POST /api/employees` - Create new employee record.
- `PUT /api/employees/:id` - Update existing employee record.
- `DELETE /api/employees/:id` - Delete employee record.

### Departments
- `GET /api/departments` - List departments with employee counts.
- `GET /api/departments/:id` - Fetch single department details.
- `POST /api/departments` - Create new department.
- `PUT /api/departments/:id` - Update department.
- `DELETE /api/departments/:id` - Delete department.

### Tasks
- `GET /api/tasks` - List task assignments (supports `?search=`, `?priority=`, `?status=`).
- `POST /api/tasks` - Assign new task to employee.
- `PUT /api/tasks/:id` - Update task progress or status.
- `DELETE /api/tasks/:id` - Delete task.

### Attendance
- `GET /api/attendance` - Query attendance records (supports `?search=`, `?status=`, `?date=`).
- `POST /api/attendance` - Log daily clock-in/out entry.
- `PUT /api/attendance/:id` - Update attendance entry.

### Leave Management
- `GET /api/leave` - List leave applications (supports `?status=`).
- `POST /api/leave` - Submit leave request.
- `PUT /api/leave/:id` - Approve or reject leave application.

---

## How Frontend & Backend Communicate

The frontend uses JavaScript `fetch()` API calls encapsulated inside `frontend/js/api.js`. When the Express server is online at `http://localhost:5000/api`, all page operations issue HTTP requests to the backend which performs SQL queries on MySQL. If the backend is offline during early frontend prototyping (Stage 1), `api.js` automatically falls back to LocalStorage (`mockStore`) so the UI remains fully functional.
