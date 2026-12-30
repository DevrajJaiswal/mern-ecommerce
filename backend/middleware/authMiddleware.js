import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || 'Jwt$trong$ecret';

export const protect = async (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(" ")[1];

        if (!token) {
            return res.status(401).json({
                message: "Authorization token missing"
            })
        }

        const decoded = jwt.verify(token, JWT_SECRET);

        req.user = decoded;

        next()
    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        })
    }
}