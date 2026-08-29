const express = require('express');
const router = express.Router();
const controller = require('../controllers/attendanceController');

router.get('/', controller.getAttendance);
router.post('/', controller.markAttendance);
router.put('/:id', controller.updateAttendance);

module.exports = router;
