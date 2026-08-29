import jwt from "jsonwebtoken";

export function authenticate(req, res, next) {
    console.log("auth header:", req.headers.authorization);
    try {
        const authHeader = req.headers.authorization;

        if(!authHeader) {
            return res.status(401).json({
                message: "Auth header is missing"
            });
        }

        const token = authHeader.startsWith("Bearer") ? authHeader.substring(7) : null;

        if(!token) {
            return res.status(401).json({
                message: "Bearer token is missing"
            });
        }

        const decoded = jwt.verify(token, "super-secret-key-change-this");

        req.user = decoded;

        next();
    }
    catch(e) {
        return res.status(401).json({
            message: "Something went wrong while authenticating user",
            error: e
        });
    }
}

