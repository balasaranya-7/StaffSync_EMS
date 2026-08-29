const { pool } = require('../config/db');

// GET /api/tasks
exports.getTasks = async (req, res, next) => {
    try {
        const { search, priority, status } = req.query;
        let query = `
            SELECT t.*, e.full_name AS employeeName, d.name AS departmentName
            FROM tasks t
            JOIN employees e ON t.assigned_to = e.id
            LEFT JOIN departments d ON t.department_id = d.id
            WHERE 1=1
        `;
        const params = [];

        if (search) {
            query += ` AND (t.title LIKE ? OR e.full_name LIKE ?)`;
            const term = `%${search}%`;
            params.push(term, term);
        }
        if (priority) {
            query += ` AND t.priority = ?`;
            params.push(priority);
        }
        if (status) {
            query += ` AND t.status = ?`;
            params.push(status);
        }

        query += ` ORDER BY t.id DESC`;

        const [rows] = await pool.query(query, params);

        const formatted = rows.map(r => ({
            id: r.id,
            title: r.title,
            description: r.description,
            assignedTo: r.assigned_to,
            employeeName: r.employeeName,
            departmentId: r.department_id,
            departmentName: r.departmentName || 'N/A',
            priority: r.priority,
            startDate: r.start_date ? new Date(r.start_date).toISOString().split('T')[0] : '',
            deadline: r.deadline ? new Date(r.deadline).toISOString().split('T')[0] : '',
            progress: r.progress,
            status: r.status
        }));

        res.json({ success: true, data: formatted });
    } catch (err) {
        next(err);
    }
};

// GET /api/tasks/:id
exports.getTaskById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const [rows] = await pool.query(`
            SELECT t.*, e.full_name AS employeeName, d.name AS departmentName
            FROM tasks t
            JOIN employees e ON t.assigned_to = e.id
            LEFT JOIN departments d ON t.department_id = d.id
            WHERE t.id = ?
        `, [id]);

        if (rows.length === 0) {
            return res.status(404).json({ success: false, message: 'Task not found' });
        }

        const r = rows[0];
        res.json({
            success: true,
            data: {
                id: r.id,
                title: r.title,
                description: r.description,
                assignedTo: r.assigned_to,
                employeeName: r.employeeName,
                departmentId: r.department_id,
                departmentName: r.departmentName || 'N/A',
                priority: r.priority,
                startDate: r.start_date ? new Date(r.start_date).toISOString().split('T')[0] : '',
                deadline: r.deadline ? new Date(r.deadline).toISOString().split('T')[0] : '',
                progress: r.progress,
                status: r.status
            }
        });
    } catch (err) {
        next(err);
    }
};

// POST /api/tasks
exports.createTask = async (req, res, next) => {
    try {
        const { title, description, assignedTo, departmentId, priority, startDate, deadline, progress, status } = req.body;

        if (!title || !assignedTo || !startDate || !deadline) {
            return res.status(400).json({ success: false, message: 'Missing required task details' });
        }

        const [result] = await pool.query(`
            INSERT INTO tasks (title, description, assigned_to, department_id, priority, start_date, deadline, progress, status)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        `, [title, description || '', assignedTo, departmentId || 1, priority || 'Medium', startDate, deadline, progress || 0, status || 'In Progress']);

        res.status(201).json({
            success: true,
            message: 'Task assigned successfully',
            data: { id: result.insertId, title }
        });
    } catch (err) {
        next(err);
    }
};

// PUT /api/tasks/:id
exports.updateTask = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { title, description, assignedTo, departmentId, priority, startDate, deadline, progress, status } = req.body;

        await pool.query(`
            UPDATE tasks
            SET title = ?, description = ?, assigned_to = ?, department_id = ?, priority = ?, start_date = ?, deadline = ?, progress = ?, status = ?
            WHERE id = ?
        `, [title, description, assignedTo, departmentId, priority, startDate, deadline, progress, status, id]);

        res.json({ success: true, message: 'Task updated successfully' });
    } catch (err) {
        next(err);
    }
};

// DELETE /api/tasks/:id
exports.deleteTask = async (req, res, next) => {
    try {
        const { id } = req.params;
        await pool.query(`DELETE FROM tasks WHERE id = ?`, [id]);
        res.json({ success: true, message: 'Task deleted successfully' });
    } catch (err) {
        next(err);
    }
};
