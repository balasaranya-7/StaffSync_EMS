const express = require('express');
const router = express.Router();
const controller = require('../controllers/leaveController');

router.get('/', controller.getLeaveRequests);
router.get('/:id', controller.getLeaveById);
router.post('/', controller.createLeaveRequest);
router.put('/:id', controller.updateLeaveStatus);

module.exports = router;
