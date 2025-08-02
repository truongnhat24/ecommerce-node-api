const jwt = require('jsonwebtoken');

const verifyToken = (token, secret) => {
    try {
        return jwt.verify(token, secret);
    } catch (error) {
        return null;
    }
};

const getTokenFromRequest = (req, tokenName) => {
    return req.cookies[tokenName] ||
        req.headers[`x-${tokenName}`] ||
        req.headers.authorization?.split(' ')[1];
};

const authenticate = async (req, res, next) => {
    try {
        // Get token from header
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                success: false,
                message: 'No token provided'
            });
        }

        const token = authHeader.split(' ')[1];

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        // Add user info to request
        req.user = {
            id: decoded.id,
            email: decoded.email
        };

        next();
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: 'Invalid token'
        });
    }
};

const isAdmin = (req, res, next) => {
    if (req.user && req.user.role === 'admin') {
        next();
    } else {
        return res.status(403).json({
            success: false,
            message: 'Can not access'
        });
    }
};

const verifyAccessToken = (req, res, next) => {
    const token = getTokenFromRequest(req, 'accessToken');
    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'Access token required'
        });
    }

    const decoded = verifyToken(token, process.env.JWT_SECRET);
    if (!decoded) {
        return res.status(403).json({
            success: false,
            message: 'Invalid access token'
        });
    }

    req.user = decoded;
    next();
};

const verifyRefreshToken = (req, res, next) => {
    const token = getTokenFromRequest(req, 'refreshToken');
    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'Refresh token required'
        });
    }

    const decoded = verifyToken(token, process.env.REFRESH_TOKEN_SECRET);
    if (!decoded) {
        return res.status(403).json({
            success: false,
            message: 'Invalid refresh token'
        });
    }

    req.user = decoded;
    next();
};

module.exports = {
    authenticate,
    isAdmin,
    verifyAccessToken,
    verifyRefreshToken
};
