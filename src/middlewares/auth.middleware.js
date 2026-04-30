import jwt from 'jsonwebtoken';

export const authMiddleware = async (req, res, next) => {
    const authorization = req.headers.authorization;

    if (!authorization) {
        return res.status(401).json({
            message: "Authorization header missing"
        })
    }

    const [type, token] = authorization.split(" ");

    if (type != "Bearer" || !token) {
        return res.status(401).json({
            message: "Invalid token format"
        })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (e) {
        console.log(e)
        return res.status(401).json({
            message: "Invalid or expired token"
        })
    }
}