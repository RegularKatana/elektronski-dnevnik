const express = require('express');
const router = express.Router();
const employeeController = require('../controllers/EmployeeController');
const { isSignedIn } = require('../middlewares/checkAuthentication');
const { isManagementEmployeeOrAdmin, isSchoolStaffOrAdmin } = require('../middlewares/checkAuthorization');

router.get('/', isSignedIn, isSchoolStaffOrAdmin, employeeController.getAllEmployees);
router.get('/user/:userId', isSignedIn, employeeController.getEmployeeByUserId);
router.get('/:id', isSignedIn, isSchoolStaffOrAdmin, employeeController.getEmployeeById);
router.post('/', isSignedIn, isManagementEmployeeOrAdmin, employeeController.createEmployee);
router.put('/:id', isSignedIn, isManagementEmployeeOrAdmin, employeeController.updateEmployee);
router.delete('/:id', isSignedIn, isManagementEmployeeOrAdmin, employeeController.deleteEmployee);

module.exports = router;