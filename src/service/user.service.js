import bcrypt from "bcryptjs";

import { findUserByEmail, createUser, findUserById } from "../repository/user.repository.js";

import { generateToken } from "../utils/jwt.js";

export async function registerUser(name, email, password) {
    const existingUser = await findUserByEmail(email);
    
    if(existingUser) {
        throw new Error("User already exists");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = createUser(name, email, hashedPassword);

    const token = generateToken(user);

    return {user, token};
}

export async function loginUser(email, password) {
     const existingUser = await findUserByEmail(email);
    
    if(!existingUser) {
        throw new Error("User does not exist with given email and password");
    }
    
    // const hashedPassword = await bcrypt.hash(password, 10);

    const passwordsMatched = await bcrypt.compare(password, existingUser.password);
    if(!passwordsMatched) {
        throw new Error("Passwords did not matched");
    }

    const token = generateToken(existingUser);

    return {existingUser, token};
}

export async function getUserProfile(userId) {

    const user = await findUserById(userId);

    if (!user) {
        throw new Error("User not found");
    }

    return user;
}