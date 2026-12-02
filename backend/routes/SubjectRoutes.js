const express = require('express');
const router = express.Router();
const subjectController = require('../controllers/SubjectController');
const { isSignedIn } = require('../middlewares/checkAuthentication');
const { isAdmin } = require('../middlewares/checkAuthorization');

router.get('/', isSignedIn, subjectController.getAllSubjects);
router.post('/', isSignedIn, isAdmin, subjectController.createSubject);
router.delete('/:id', isSignedIn, isAdmin, subjectController.deleteSubject);

module.exports = router;