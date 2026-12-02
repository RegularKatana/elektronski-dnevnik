const express = require('express');
const router = express.Router();
const parentController = require('../controllers/ParentController');
const { isSignedIn } = require('../middlewares/checkAuthentication');
const { isManagementEmployeeOrAdmin, isSchoolStaffOrAdmin } = require('../middlewares/checkAuthorization');

router.get('/', isSignedIn, isSchoolStaffOrAdmin, parentController.getAllParents);
router.get('/user/:userId', isSignedIn, parentController.getParentByUserId);
router.get('/:id', isSignedIn, parentController.getParentById);
router.post('/', isSignedIn, isManagementEmployeeOrAdmin, parentController.createParent);
router.put('/:id', isSignedIn, isManagementEmployeeOrAdmin, parentController.updateParent);
router.delete('/:id', isSignedIn, isManagementEmployeeOrAdmin, parentController.deleteParent);

module.exports = router;