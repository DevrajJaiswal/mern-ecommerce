import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || 'Jwt$trong$ecret';

export const protect = (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(" ")[1];

        if (!token) {
            return res.status(401).json({
                code: "TOKEN_MISSING",
                message: "Authentication required"
            });
        }

        const decoded = jwt.verify(token, JWT_SECRET);

        req.user = decoded;

        next();

    } catch (error) {

        if (error instanceof jwt.TokenExpiredError) {
            return res.status(401).json({
                code: "TOKEN_EXPIRED",
                message: "Your session has expired. Please login again."
            });
        }

        return res.status(401).json({
            code: "INVALID_TOKEN",
            message: "Invalid authentication token"
        });
    }
};

export const protectAdmin = (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(" ")[1];

        if (!token) {
            return res.status(401).json({
                code: "TOKEN_MISSING",
                message: "Authentication required"
            });
        }

        const decoded = jwt.verify(token, JWT_SECRET);

        if (!decoded.role || decoded.role !== 'admin') {
            return res.status(403).json({
                code: "FORBIDDEN",
                message: "Access denied. Admin privileges required."
            });
        }

        req.user = decoded;

        next();

    } catch (error) {

        if (error instanceof jwt.TokenExpiredError) {
            return res.status(401).json({
                code: "TOKEN_EXPIRED",
                message: "Your session has expired. Please login again."
            });
        }

        return res.status(401).json({
            code: "INVALID_TOKEN",
            message: "Invalid authentication token"
        });
    }
};