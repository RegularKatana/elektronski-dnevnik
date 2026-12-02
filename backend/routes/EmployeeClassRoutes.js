const express = require('express');
const router = express.Router();
const employeeClassController = require('../controllers/EmployeeClassController');
const { isSignedIn } = require('../middlewares/checkAuthentication');
const { isManagementEmployeeOrAdmin, isSchoolStaffOrAdmin } = require('../middlewares/checkAuthorization');

router.get('/', isSignedIn, isSchoolStaffOrAdmin, employeeClassController.getAllEmployeeClasses);
router.post('/', isSignedIn, isManagementEmployeeOrAdmin, employeeClassController.assignEmployeeToClass);
router.delete('/:id', isSignedIn, isManagementEmployeeOrAdmin, employeeClassController.removeEmployeeFromClass);

module.exports = router;