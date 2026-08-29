const { pool } = require('../config/db');

// GET /api/departments
exports.getDepartments = async (req, res, next) => {
    try {
        const [rows] = await pool.query(`
            SELECT d.*, COUNT(e.id) AS employeeCount
            FROM departments d
            LEFT JOIN employees e ON d.id = e.department_id
            GROUP BY d.id
            ORDER BY d.id ASC
        `);

        const formatted = rows.map(r => ({
            id: r.id,
            name: r.name,
            managerId: r.manager_id,
            managerName: r.manager_name || 'Unassigned',
            description: r.description,
            employeeCount: r.employeeCount || 0
        }));

        res.json({ success: true, data: formatted });
    } catch (err) {
        next(err);
    }
};

// GET /api/departments/:id
exports.getDepartmentById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const [rows] = await pool.query(`
            SELECT d.*, COUNT(e.id) AS employeeCount
            FROM departments d
            LEFT JOIN employees e ON d.id = e.department_id
            WHERE d.id = ?
            GROUP BY d.id
        `, [id]);

        if (rows.length === 0) {
            return res.status(404).json({ success: false, message: 'Department not found' });
        }

        const r = rows[0];
        res.json({
            success: true,
            data: {
                id: r.id,
                name: r.name,
                managerId: r.manager_id,
                managerName: r.manager_name || 'Unassigned',
                description: r.description,
                employeeCount: r.employeeCount || 0
            }
        });
    } catch (err) {
        next(err);
    }
};

// POST /api/departments
exports.createDepartment = async (req, res, next) => {
    try {
        const { name, managerId, managerName, description } = req.body;
        if (!name) {
            return res.status(400).json({ success: false, message: 'Department name is required' });
        }

        const [result] = await pool.query(`
            INSERT INTO departments (name, manager_id, manager_name, description)
            VALUES (?, ?, ?, ?)
        `, [name, managerId || null, managerName || null, description || '']);

        res.status(201).json({
            success: true,
            message: 'Department created successfully',
            data: { id: result.insertId, name }
        });
    } catch (err) {
        next(err);
    }
};

// PUT /api/departments/:id
exports.updateDepartment = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { name, managerId, managerName, description } = req.body;

        await pool.query(`
            UPDATE departments
            SET name = ?, manager_id = ?, manager_name = ?, description = ?
            WHERE id = ?
        `, [name, managerId || null, managerName || null, description, id]);

        res.json({ success: true, message: 'Department updated successfully' });
    } catch (err) {
        next(err);
    }
};

// DELETE /api/departments/:id
exports.deleteDepartment = async (req, res, next) => {
    try {
        const { id } = req.params;
        await pool.query(`DELETE FROM departments WHERE id = ?`, [id]);
        res.json({ success: true, message: 'Department deleted successfully' });
    } catch (err) {
        next(err);
    }
};
