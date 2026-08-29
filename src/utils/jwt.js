import jwt from "jsonwebtoken";

export function generateToken(user) {
    return jwt.sign(
        {
            id: user.id,
            email: user.email
            
        },
        "super-secret-key-change-this",
        {
            expiresIn: process.env.JWT_EXPIRES_IN || "1d",
        }
    )
}