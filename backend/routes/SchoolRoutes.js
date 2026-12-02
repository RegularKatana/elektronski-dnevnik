const express = require('express');
const router = express.Router();
const schoolController = require('../controllers/SchoolController');
const { isSignedIn } = require('../middlewares/checkAuthentication');
const { isAdmin } = require('../middlewares/checkAuthorization');

router.get('/', isSignedIn, schoolController.getAllSchools);
router.get('/lookups', isSignedIn, schoolController.getSchoolLookups);
router.get('/:id', isSignedIn, schoolController.getSchoolById);
router.post('/', isSignedIn, isAdmin, schoolController.createSchool);
router.put('/:id', isSignedIn, isAdmin, schoolController.updateSchool);
router.delete('/:id', isSignedIn, isAdmin, schoolController.deleteSchool);

module.exports = router;