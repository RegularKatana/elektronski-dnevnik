const express = require('express');
const router = express.Router();
const studentController = require('../controllers/StudentController');
const { isSignedIn } = require('../middlewares/checkAuthentication');
const { isManagementEmployeeOrAdmin, isSchoolStaffOrAdmin } = require('../middlewares/checkAuthorization');

router.get('/', isSignedIn, isSchoolStaffOrAdmin, studentController.getAllStudents);
router.get('/user/:userId', isSignedIn, studentController.getStudentByUserId);
router.get('/:id', isSignedIn, studentController.getStudentById);
router.post('/', isSignedIn, isManagementEmployeeOrAdmin, studentController.createStudent);
router.put('/:id', isSignedIn, isSchoolStaffOrAdmin, studentController.updateStudent);
router.delete('/:id', isSignedIn, isManagementEmployeeOrAdmin, studentController.deleteStudent);

module.exports = router;