const express = require('express');
const authController = require('../controllers/auth.controller');
const authValidation = require('../validation/auth.validation');
const validate = require('../middlewares/validate.middleware');
const { route } = require('./posts.route');

const router = express.Router();

router.post('/register', authValidation.registerValidationRules(), validate, authController.registerUser);
router.post('/login',authController.loginUser)

module.exports = router;