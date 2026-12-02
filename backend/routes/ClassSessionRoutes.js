const express = require('express');
const router = express.Router();
const classSessionController = require('../controllers/ClassSessionController');
const { isSignedIn } = require('../middlewares/checkAuthentication');
const { isProfessorOrAdmin } = require('../middlewares/checkAuthorization');

router.get('/', isSignedIn, classSessionController.getAllClassSessions);
router.post('/', isSignedIn, isProfessorOrAdmin, classSessionController.createClassSession);
router.put('/:id/close', isSignedIn, isProfessorOrAdmin, classSessionController.closeClassSession);

module.exports = router;