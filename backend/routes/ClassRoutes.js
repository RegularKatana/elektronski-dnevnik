const express = require('express');
const router = express.Router();
const classController = require('../controllers/ClassController');
const { isSignedIn } = require('../middlewares/checkAuthentication');
const { isManagementEmployeeOrAdmin } = require('../middlewares/checkAuthorization');

router.get('/', isSignedIn, classController.getAllClasses);
router.get('/subdivisions', isSignedIn, classController.getSubdivisions);
router.get('/:id', isSignedIn, classController.getClassById);
router.post('/', isSignedIn, isManagementEmployeeOrAdmin, classController.createClass);
router.put('/:id', isSignedIn, isManagementEmployeeOrAdmin, classController.updateClass);
router.delete('/:id', isSignedIn, isManagementEmployeeOrAdmin, classController.deleteClass);

module.exports = router;