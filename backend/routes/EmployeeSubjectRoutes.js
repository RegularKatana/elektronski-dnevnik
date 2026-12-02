const express = require('express');
const router = express.Router();
const employeeSubjectController = require('../controllers/EmployeeSubjectController');
const { isSignedIn } = require('../middlewares/checkAuthentication');
const { isManagementEmployeeOrAdmin } = require('../middlewares/checkAuthorization');

router.get('/', isSignedIn, employeeSubjectController.getAllEmployeeSubjects);
router.get('/class-subjects', isSignedIn, employeeSubjectController.getClassSubjects);
router.post('/', isSignedIn, isManagementEmployeeOrAdmin, employeeSubjectController.assignSubjectToEmployee);
router.post('/class-subjects', isSignedIn, isManagementEmployeeOrAdmin, employeeSubjectController.assignSubjectToClass);
router.delete('/:id', isSignedIn, isManagementEmployeeOrAdmin, employeeSubjectController.removeSubjectFromEmployee);

module.exports = router;