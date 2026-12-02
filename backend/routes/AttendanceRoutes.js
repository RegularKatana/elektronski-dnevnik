const express = require('express');
const router = express.Router();
const attendanceController = require('../controllers/AttendanceController');
const { isSignedIn } = require('../middlewares/checkAuthentication');
const { isProfessorOrAdmin, isStudentOrAdmin } = require('../middlewares/checkAuthorization');

router.get('/', isSignedIn, attendanceController.getAttendance);
router.post('/scan', isSignedIn, isStudentOrAdmin, attendanceController.scanQrAttendance);
router.post('/manual', isSignedIn, isProfessorOrAdmin, attendanceController.updateAttendanceManual);
router.put('/:id/excuse', isSignedIn, isProfessorOrAdmin, attendanceController.excuseAbsence);

module.exports = router;