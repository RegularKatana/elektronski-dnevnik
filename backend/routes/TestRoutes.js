const express = require('express');
const router = express.Router();
const testController = require('../controllers/TestController');
const { isSignedIn } = require('../middlewares/checkAuthentication');
const { isProfessorOrAdmin } = require('../middlewares/checkAuthorization');

router.get('/', isSignedIn, testController.getAllTests);
router.get('/lookups', isSignedIn, testController.getTestLookups);
router.post('/', isSignedIn, isProfessorOrAdmin, testController.createTest);
router.put('/:id', isSignedIn, isProfessorOrAdmin, testController.updateTest);
router.delete('/:id', isSignedIn, isProfessorOrAdmin, testController.deleteTest);

module.exports = router;