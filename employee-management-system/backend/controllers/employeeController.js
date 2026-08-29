const { pool } = require('../config/db');

// GET /api/employees
exports.getEmployees = async (req, res, next) => {
    try {
        const { search, departmentId, status } = req.query;
        let query = `
            SELECT e.*, d.name AS departmentName, m.full_name AS managerName 
            FROM employees e
            LEFT JOIN departments d ON e.department_id = d.id
            LEFT JOIN employees m ON e.manager_id = m.id
            WHERE 1=1
        `;
        const params = [];

        if (search) {
            query += ` AND (e.full_name LIKE ? OR e.emp_id LIKE ? OR e.email LIKE ?)`;
            const term = `%${search}%`;
            params.push(term, term, term);
        }
        if (departmentId) {
            query += ` AND e.department_id = ?`;
            params.push(departmentId);
        }
        if (status) {
            query += ` AND e.status = ?`;
            params.push(status);
        }

        query += ` ORDER BY e.id DESC`;

        const [rows] = await pool.query(query, params);
        
        // Map database field names to camelCase for frontend consistency
        const formatted = rows.map(r => ({
            id: r.id,
            empId: r.emp_id,
            fullName: r.full_name,
            email: r.email,
            phone: r.phone,
            departmentId: r.department_id,
            departmentName: r.departmentName || 'N/A',
            designation: r.designation,
            status: r.status,
            joiningDate: r.joining_date ? new Date(r.joining_date).toISOString().split('T')[0] : '',
            managerId: r.manager_id,
            managerName: r.managerName || 'N/A',
            avatar: r.avatar
        }));

        res.json({ success: true, data: formatted, total: formatted.length });
    } catch (err) {
        next(err);
    }
};

// GET /api/employees/:id
exports.getEmployeeById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const [rows] = await pool.query(`
            SELECT e.*, d.name AS departmentName, m.full_name AS managerName 
            FROM employees e
            LEFT JOIN departments d ON e.department_id = d.id
            LEFT JOIN employees m ON e.manager_id = m.id
            WHERE e.id = ?
        `, [id]);

        if (rows.length === 0) {
            return res.status(404).json({ success: false, message: 'Employee not found' });
        }

        const r = rows[0];
        const formatted = {
            id: r.id,
            empId: r.emp_id,
            fullName: r.full_name,
            email: r.email,
            phone: r.phone,
            departmentId: r.department_id,
            departmentName: r.departmentName || 'N/A',
            designation: r.designation,
            status: r.status,
            joiningDate: r.joining_date ? new Date(r.joining_date).toISOString().split('T')[0] : '',
            managerId: r.manager_id,
            managerName: r.managerName || 'N/A',
            avatar: r.avatar
        };

        res.json({ success: true, data: formatted });
    } catch (err) {
        next(err);
    }
};

// POST /api/employees
exports.createEmployee = async (req, res, next) => {
    try {
        const { empId, fullName, email, phone, departmentId, designation, status, joiningDate, managerId, avatar } = req.body;
        
        if (!empId || !fullName || !email || !departmentId || !designation) {
            return res.status(400).json({ success: false, message: 'Missing required employee fields' });
        }

        const [result] = await pool.query(`
            INSERT INTO employees (emp_id, full_name, email, phone, department_id, designation, status, joining_date, manager_id, avatar)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `, [empId, fullName, email, phone, departmentId, designation, status || 'Active', joiningDate, managerId || null, avatar || 'EP']);

        res.status(201).json({
            success: true,
            message: 'Employee record created successfully',
            data: { id: result.insertId, empId, fullName, email }
        });
    } catch (err) {
        next(err);
    }
};

// PUT /api/employees/:id
exports.updateEmployee = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { empId, fullName, email, phone, departmentId, designation, status, joiningDate, managerId } = req.body;

        await pool.query(`
            UPDATE employees 
            SET emp_id = ?, full_name = ?, email = ?, phone = ?, department_id = ?, designation = ?, status = ?, joining_date = ?, manager_id = ?
            WHERE id = ?
        `, [empId, fullName, email, phone, departmentId, designation, status, joiningDate, managerId || null, id]);

        res.json({ success: true, message: 'Employee record updated successfully' });
    } catch (err) {
        next(err);
    }
};

// DELETE /api/employees/:id
exports.deleteEmployee = async (req, res, next) => {
    try {
        const { id } = req.params;
        await pool.query(`DELETE FROM employees WHERE id = ?`, [id]);
        res.json({ success: true, message: 'Employee record deleted successfully' });
    } catch (err) {
        next(err);
    }
};
