const express = require('express');
const router = express.Router();
const cookieController = require('../controllers/CookieController');
const { isSignedIn } = require('../middlewares/checkAuthentication');
const { isManagementEmployeeOrAdmin } = require('../middlewares/checkAuthorization');

router.get('/', isSignedIn, isManagementEmployeeOrAdmin, cookieController.getAllCookies);
router.post('/', isSignedIn, isManagementEmployeeOrAdmin, cookieController.createCookie);
router.delete('/:id', isSignedIn, isManagementEmployeeOrAdmin, cookieController.deleteCookie);

module.exports = router;