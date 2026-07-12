const userController = require('../controllers/userController');
const express = require('express');

const router = express.Router();

router.post('/register', userController.registerUser);
router.post('/login', userController.loginUser);
router.get('/single-user/:id', userController.getUserById);

module.exports = router;
