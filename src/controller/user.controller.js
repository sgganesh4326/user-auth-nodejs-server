import { registerUser, loginUser, getUserProfile } from "../service/user.service.js";

export async function register(req, res, next) {
    try {
        const {name, email, password} = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "Name, email and password are required"
            });
        }

        const registeredUser = await registerUser(name,email, password);

        res.status(201).result(registeredUser);
    } catch(e) {
        next(e);
    }
}

export async function login(req, res, next) {
    try {
        const {email, password} = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const loggedUser = await loginUser(email, password);

        res.json(loggedUser);
    } catch(e) {
        next(e);
    }
}

export async function profile(req, res, next) {

    try {

        const user = await getUserProfile(
            req.user.id
        );

        res.json({
            user
        });

    } catch (error) {

        next(error);
    }
}