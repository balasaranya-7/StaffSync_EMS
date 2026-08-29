const { pool } = require('../config/db');

// GET /api/leave
exports.getLeaveRequests = async (req, res, next) => {
    try {
        const { status } = req.query;
        let query = `
            SELECT l.*, e.full_name AS employeeName, e.emp_id AS empId, d.name AS departmentName
            FROM leave_requests l
            JOIN employees e ON l.employee_id = e.id
            LEFT JOIN departments d ON e.department_id = d.id
            WHERE 1=1
        `;
        const params = [];

        if (status) {
            query += ` AND l.status = ?`;
            params.push(status);
        }

        query += ` ORDER BY l.id DESC`;

        const [rows] = await pool.query(query, params);

        const formatted = rows.map(r => ({
            id: r.id,
            employeeId: r.employee_id,
            employeeName: r.employeeName,
            empId: r.empId,
            departmentName: r.departmentName || 'N/A',
            leaveType: r.leave_type,
            fromDate: r.from_date ? new Date(r.from_date).toISOString().split('T')[0] : '',
            toDate: r.to_date ? new Date(r.to_date).toISOString().split('T')[0] : '',
            reason: r.reason,
            status: r.status
        }));

        res.json({ success: true, data: formatted });
    } catch (err) {
        next(err);
    }
};

// GET /api/leave/:id
exports.getLeaveById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const [rows] = await pool.query(`
            SELECT l.*, e.full_name AS employeeName, e.emp_id AS empId, d.name AS departmentName
            FROM leave_requests l
            JOIN employees e ON l.employee_id = e.id
            LEFT JOIN departments d ON e.department_id = d.id
            WHERE l.id = ?
        `, [id]);

        if (rows.length === 0) {
            return res.status(404).json({ success: false, message: 'Leave application not found' });
        }

        const r = rows[0];
        res.json({
            success: true,
            data: {
                id: r.id,
                employeeId: r.employee_id,
                employeeName: r.employeeName,
                empId: r.empId,
                departmentName: r.departmentName || 'N/A',
                leaveType: r.leave_type,
                fromDate: r.from_date ? new Date(r.from_date).toISOString().split('T')[0] : '',
                toDate: r.to_date ? new Date(r.to_date).toISOString().split('T')[0] : '',
                reason: r.reason,
                status: r.status
            }
        });
    } catch (err) {
        next(err);
    }
};

// POST /api/leave
exports.createLeaveRequest = async (req, res, next) => {
    try {
        const { employeeId, leaveType, fromDate, toDate, reason } = req.body;

        if (!employeeId || !leaveType || !fromDate || !toDate || !reason) {
            return res.status(400).json({ success: false, message: 'Missing required leave application fields' });
        }

        const [result] = await pool.query(`
            INSERT INTO leave_requests (employee_id, leave_type, from_date, to_date, reason, status)
            VALUES (?, ?, ?, ?, ?, 'Pending')
        `, [employeeId, leaveType, fromDate, toDate, reason]);

        res.status(201).json({
            success: true,
            message: 'Leave application submitted successfully',
            data: { id: result.insertId }
        });
    } catch (err) {
        next(err);
    }
};

// PUT /api/leave/:id (Approve/Reject)
exports.updateLeaveStatus = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!['Approved', 'Rejected', 'Pending'].includes(status)) {
            return res.status(400).json({ success: false, message: 'Invalid leave status' });
        }

        await pool.query(`
            UPDATE leave_requests SET status = ? WHERE id = ?
        `, [status, id]);

        res.json({ success: true, message: `Leave application ${status.toLowerCase()} successfully` });
    } catch (err) {
        next(err);
    }
};
