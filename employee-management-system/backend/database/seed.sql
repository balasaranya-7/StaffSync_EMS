-- Seed Data Script for Employee Management System
USE employee_db;

-- Populate Departments
INSERT INTO departments (id, name, manager_name, description) VALUES
(1, 'Engineering & IT', 'Sarah Jenkins', 'Core software development, infrastructure, and technical operations.'),
(2, 'Human Resources', 'Michael Chang', 'Talent acquisition, employee relations, payroll, and corporate policies.'),
(3, 'Marketing & Growth', 'Elena Rostova', 'Brand strategy, digital marketing, public relations, and content operations.'),
(4, 'Finance & Accounting', 'David Miller', 'Financial planning, auditing, budgeting, and revenue assurance.'),
(5, 'Sales & Partnerships', 'James Wilson', 'Enterprise sales, client relationship management, and business growth.'),
(6, 'Product Design', 'Amanda Vance', 'User experience research, UI design, product prototyping, and brand identity.')
ON DUPLICATE KEY UPDATE name=VALUES(name);

-- Populate Employees
INSERT INTO employees (id, emp_id, full_name, email, phone, department_id, designation, status, joining_date, manager_id, avatar) VALUES
(1, 'EMP-1001', 'Sarah Jenkins', 's.jenkins@acmecorp.com', '+1 (555) 234-5678', 1, 'VP of Engineering', 'Active', '2021-03-15', NULL, 'SJ'),
(2, 'EMP-1002', 'Michael Chang', 'm.chang@acmecorp.com', '+1 (555) 345-6789', 2, 'HR Director', 'Active', '2020-06-01', NULL, 'MC'),
(3, 'EMP-1003', 'Elena Rostova', 'e.rostova@acmecorp.com', '+1 (555) 456-7890', 3, 'CMO', 'Working', '2021-01-10', NULL, 'ER'),
(4, 'EMP-1004', 'David Miller', 'd.miller@acmecorp.com', '+1 (555) 567-8901', 4, 'Finance Manager', 'Active', '2019-11-20', NULL, 'DM'),
(5, 'EMP-1005', 'James Wilson', 'j.wilson@acmecorp.com', '+1 (555) 678-9012', 5, 'Sales VP', 'Working', '2022-02-01', NULL, 'JW'),
(6, 'EMP-1006', 'Amanda Vance', 'a.vance@acmecorp.com', '+1 (555) 789-0123', 6, 'Head of Product Design', 'Active', '2021-08-15', NULL, 'AV'),
(7, 'EMP-1007', 'Robert Taylor', 'r.taylor@acmecorp.com', '+1 (555) 890-1234', 1, 'Senior Backend Lead', 'Working', '2022-05-12', 1, 'RT'),
(8, 'EMP-1008', 'Emily Davis', 'e.davis@acmecorp.com', '+1 (555) 901-2345', 1, 'Frontend Engineer', 'On Leave', '2023-01-20', 1, 'ED'),
(9, 'EMP-1009', 'Alex Rivera', 'a.rivera@acmecorp.com', '+1 (555) 012-3456', 6, 'UI/UX Designer', 'Active', '2023-03-01', 6, 'AR')
ON DUPLICATE KEY UPDATE full_name=VALUES(full_name);

-- Update Department manager_ids
UPDATE departments SET manager_id = 1 WHERE id = 1;
UPDATE departments SET manager_id = 2 WHERE id = 2;
UPDATE departments SET manager_id = 3 WHERE id = 3;
UPDATE departments SET manager_id = 4 WHERE id = 4;
UPDATE departments SET manager_id = 5 WHERE id = 5;
UPDATE departments SET manager_id = 6 WHERE id = 6;

-- Populate Tasks
INSERT INTO tasks (id, title, description, assigned_to, department_id, priority, start_date, deadline, progress, status) VALUES
(101, 'REST API Database Indexing', 'Optimize SQL queries and add composite indexes to high-frequency tables.', 7, 1, 'High', '2026-08-01', '2026-08-12', 75, 'In Progress'),
(102, 'Dashboard Chart Widget', 'Implement real-time responsive analytics summary charts.', 8, 1, 'Medium', '2026-08-03', '2026-08-15', 40, 'In Progress'),
(103, 'Employee Detail Wireframes', 'Design clean tabbed layout specs for employee detailed view.', 9, 6, 'High', '2026-08-05', '2026-08-10', 90, 'In Progress')
ON DUPLICATE KEY UPDATE title=VALUES(title);

-- Populate Attendance
INSERT INTO attendance (id, employee_id, date, check_in, check_out, working_hours, status) VALUES
(501, 1, '2026-08-07', '08:52 AM', '05:30 PM', '8h 38m', 'Present'),
(502, 2, '2026-08-07', '09:05 AM', '05:45 PM', '8h 40m', 'Present'),
(503, 3, '2026-08-07', '09:28 AM', '06:00 PM', '8h 32m', 'Late'),
(504, 7, '2026-08-07', '09:00 AM', '05:30 PM', '8h 30m', 'Present'),
(505, 8, '2026-08-07', '-', '-', '0h 00m', 'Absent')
ON DUPLICATE KEY UPDATE date=VALUES(date);

-- Populate Leave Requests
INSERT INTO leave_requests (id, employee_id, leave_type, from_date, to_date, reason, status) VALUES
(901, 8, 'Sick Leave', '2026-08-07', '2026-08-09', 'Fever and medical rest advised by doctor.', 'Approved'),
(902, 7, 'Paid Leave', '2026-08-20', '2026-08-25', 'Annual vacation.', 'Pending')
ON DUPLICATE KEY UPDATE leave_type=VALUES(leave_type);
