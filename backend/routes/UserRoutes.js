const express = require('express');
const router = express.Router();
const userController = require('../controllers/UserController');
const { isSignedIn } = require('../middlewares/checkAuthentication');
const { isAdmin, isManagementEmployeeOrAdmin } = require('../middlewares/checkAuthorization');

router.get('/', isSignedIn, isManagementEmployeeOrAdmin, userController.getAllUsers);
router.get('/:id', isSignedIn, userController.getUserById);
router.put('/:id', isSignedIn, userController.updateUser);
router.delete('/:id', isSignedIn, isAdmin, userController.deleteUser);

module.exports = router;