const { pool } = require('../config/db');

// GET /api/reports
exports.getReportData = async (req, res, next) => {
    try {
        const [departments] = await pool.query(`
            SELECT d.name, COUNT(e.id) AS count
            FROM departments d
            LEFT JOIN employees e ON d.id = e.department_id
            GROUP BY d.id
        `);

        const [[{ present }]] = await pool.query(`SELECT COUNT(*) AS present FROM attendance WHERE status = 'Present'`);
        const [[{ absent }]] = await pool.query(`SELECT COUNT(*) AS absent FROM attendance WHERE status = 'Absent'`);
        const [[{ late }]] = await pool.query(`SELECT COUNT(*) AS late FROM attendance WHERE status = 'Late'`);
        const [[{ halfDay }]] = await pool.query(`SELECT COUNT(*) AS halfDay FROM attendance WHERE status = 'Half Day'`);

        const [[{ completed }]] = await pool.query(`SELECT COUNT(*) AS completed FROM tasks WHERE status = 'Completed'`);
        const [[{ inProgress }]] = await pool.query(`SELECT COUNT(*) AS inProgress FROM tasks WHERE status = 'In Progress'`);
        const [[{ notStarted }]] = await pool.query(`SELECT COUNT(*) AS notStarted FROM tasks WHERE status = 'Not Started'`);

        const [[{ approved }]] = await pool.query(`SELECT COUNT(*) AS approved FROM leave_requests WHERE status = 'Approved'`);
        const [[{ pending }]] = await pool.query(`SELECT COUNT(*) AS pending FROM leave_requests WHERE status = 'Pending'`);
        const [[{ rejected }]] = await pool.query(`SELECT COUNT(*) AS rejected FROM leave_requests WHERE status = 'Rejected'`);

        res.json({
            success: true,
            departments: departments || [],
            attendanceStats: { present: present || 0, absent: absent || 0, late: late || 0, halfDay: halfDay || 0 },
            taskCompletion: { completed: completed || 0, inProgress: inProgress || 0, notStarted: notStarted || 0 },
            leaveStats: { approved: approved || 0, pending: pending || 0, rejected: rejected || 0 }
        });
    } catch (err) {
        next(err);
    }
};
