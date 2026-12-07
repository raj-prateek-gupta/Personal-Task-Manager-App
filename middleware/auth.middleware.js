const jwt = require('jsonwebtoken');

const authMiddleWare = async (req, res, next) => {

    const authHeader = req.headers.authorization;

    console.log(authHeader);

    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'Access denied. Token is required.'
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        console.log('Decoded JWT:', decoded);
        req.user = decoded;
        console.log('Middleware user:', req.user);
        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: 'Invalid or expired token'
        });

    }

}

module.exports = authMiddleWare;