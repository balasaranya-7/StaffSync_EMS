const { pool } = require('../config/db');

// GET /api/dashboard/stats
exports.getDashboardStats = async (req, res, next) => {
    try {
        const [[{ totalEmployees }]] = await pool.query(`SELECT COUNT(*) AS totalEmployees FROM employees`);
        const [[{ totalDepartments }]] = await pool.query(`SELECT COUNT(*) AS totalDepartments FROM departments`);
        const [[{ activeTasks }]] = await pool.query(`SELECT COUNT(*) AS activeTasks FROM tasks WHERE status = 'In Progress'`);
        const [[{ completedTasks }]] = await pool.query(`SELECT COUNT(*) AS completedTasks FROM tasks WHERE status = 'Completed'`);
        const [[{ pendingApprovals }]] = await pool.query(`SELECT COUNT(*) AS pendingApprovals FROM leave_requests WHERE status = 'Pending'`);
        const [[{ onLeave }]] = await pool.query(`SELECT COUNT(*) AS onLeave FROM employees WHERE status = 'On Leave'`);
        
        const today = new Date().toISOString().split('T')[0];
        const [[{ presentToday }]] = await pool.query(`SELECT COUNT(*) AS presentToday FROM attendance WHERE date = ? AND status IN ('Present', 'Late')`, [today]);

        const [recentHires] = await pool.query(`
            SELECT e.id, e.emp_id AS empId, e.full_name AS fullName, e.status, e.joining_date AS joiningDate, d.name AS departmentName
            FROM employees e
            LEFT JOIN departments d ON e.department_id = d.id
            ORDER BY e.joining_date DESC
            LIMIT 5
        `);

        res.json({
            success: true,
            totalEmployees: totalEmployees || 0,
            presentToday: presentToday || 0,
            onLeave: onLeave || 0,
            totalDepartments: totalDepartments || 0,
            activeTasks: activeTasks || 0,
            completedTasks: completedTasks || 0,
            pendingApprovals: pendingApprovals || 0,
            recentHires: recentHires || []
        });
    } catch (err) {
        next(err);
    }
};
