const { pool } = require('../config/db');

// GET /api/attendance
exports.getAttendance = async (req, res, next) => {
    try {
        const { search, status, date } = req.query;
        let query = `
            SELECT a.*, e.full_name AS employeeName, e.emp_id AS empId
            FROM attendance a
            JOIN employees e ON a.employee_id = e.id
            WHERE 1=1
        `;
        const params = [];

        if (search) {
            query += ` AND (e.full_name LIKE ? OR e.emp_id LIKE ?)`;
            const term = `%${search}%`;
            params.push(term, term);
        }
        if (status) {
            query += ` AND a.status = ?`;
            params.push(status);
        }
        if (date) {
            query += ` AND a.date = ?`;
            params.push(date);
        }

        query += ` ORDER BY a.date DESC, a.id DESC`;

        const [rows] = await pool.query(query, params);

        const formatted = rows.map(r => ({
            id: r.id,
            employeeId: r.employee_id,
            employeeName: r.employeeName,
            empId: r.empId,
            date: r.date ? new Date(r.date).toISOString().split('T')[0] : '',
            checkIn: r.check_in,
            checkOut: r.check_out,
            workingHours: r.working_hours,
            status: r.status
        }));

        res.json({ success: true, data: formatted });
    } catch (err) {
        next(err);
    }
};

// POST /api/attendance
exports.markAttendance = async (req, res, next) => {
    try {
        const { employeeId, date, checkIn, checkOut, workingHours, status } = req.body;

        if (!employeeId || !date || !status) {
            return res.status(400).json({ success: false, message: 'Employee ID, date, and status are required' });
        }

        const [result] = await pool.query(`
            INSERT INTO attendance (employee_id, date, check_in, check_out, working_hours, status)
            VALUES (?, ?, ?, ?, ?, ?)
            ON DUPLICATE KEY UPDATE 
            check_in = VALUES(check_in), check_out = VALUES(check_out), working_hours = VALUES(working_hours), status = VALUES(status)
        `, [employeeId, date, checkIn || null, checkOut || null, workingHours || '8h 00m', status]);

        res.status(201).json({
            success: true,
            message: 'Attendance record saved successfully',
            data: { id: result.insertId }
        });
    } catch (err) {
        next(err);
    }
};

// PUT /api/attendance/:id
exports.updateAttendance = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { checkIn, checkOut, workingHours, status } = req.body;

        await pool.query(`
            UPDATE attendance
            SET check_in = ?, check_out = ?, working_hours = ?, status = ?
            WHERE id = ?
        `, [checkIn, checkOut, workingHours, status, id]);

        res.json({ success: true, message: 'Attendance record updated successfully' });
    } catch (err) {
        next(err);
    }
};
