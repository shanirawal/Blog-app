const {body, validationResult} = require('express-validator');

const registerValidationRules = () => {
    return [
        body("username")
        .notEmpty()
        .withMessage("Username is required")
        .isString()
        .isLength({ min: 4 })
        .withMessage("Username must be at least 4 characters long"),

        body("email")
        .notEmpty()
        .withMessage("Email is required")
        .isEmail()
        .withMessage("Please enter a valid email"),

        body("password")
        .notEmpty()
        .withMessage("Password is required")
        .isLength({ min: 6 })
        .withMessage("Password must be at least 6 characters long")
    ];
};

const  loginValidationRules = () => {
    return [
        body("email")
        .notEmpty()
        .withMessage("Email is required")
        .isEmail()
        .withMessage("Please enter a valid email"),
        body("password")
        .notEmpty()
        .withMessage("Password is required")
    ];
};

module.exports = {
    registerValidationRules,
    loginValidationRules
}