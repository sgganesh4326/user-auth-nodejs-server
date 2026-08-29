import { pool } from "../config/db.js";

export async function findUserByEmail(email) {
    const result = await pool.query(
        `
        SELECT *
        FROM users
        WHERE email = $1
        `,
        [email]
    );

    console.log("find user by email result: ", result);

    return result.rows[0];
}

export async function createUser(name, email, password) {
    const user = pool.query(
        `
        Insert into users
        (name, email, password)
        VALUES ($1, $2, $3)
        RETURNING id, name, email, created_at
        `,
        [name, email, password]
    );

    return result.rows[0];
}

export async function findUserById(id) {

    const result = await pool.query(
        `
        SELECT id, name, email, created_at
        FROM users
        WHERE id = $1
        `,
        [id]
    );

    return result.rows[0];
}