const express = require('express');
const router = express.Router();
const validationMiddleware = require('../../middlewares/validation.middleware');
const { verifyAccessToken, verifyRefreshToken } = require('../../middlewares/authenticate.middleware');
const authController = require('./auth.controller');
const authValidator = require('./auth.validator');

// Public routes
router.post('/register', 
    validationMiddleware(authValidator.register), 
    authController.register
);

router.post('/login', 
    validationMiddleware(authValidator.login), 
    authController.login
);

// Protected routes
router.post('/refresh-token',
    authController.getNewAccessToken
);

router.post('/signout', 
    verifyAccessToken,
    authController.signout
);

module.exports = router;
