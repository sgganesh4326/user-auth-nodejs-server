// fs module
// const fs = require('fs');
// fs.writeFileSync('output.txt', 'Hello, World!', 'utf8');
// console.log(fs.readFileSync('output.txt', 'utf8'));

import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import userRoutes from "./routes/user.routes.js"

import { errorHandler } from "./middleware/error.middleware.js";

dotenv.config();

const app = express();

// middleware
app.use(cors());
app.use(express.json());

app.get('/health', (req, res)=> {
    res.json({
        status: "OK",
        message: "E-commerce API is running"
    });
})

// routes
app.use("/api/users", userRoutes);

// error handler
app.use(errorHandler);

app.get('/', (req, res) => {
    res.json({
        status: "OK",
        message: "Server is running"
    });
})

// server config
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Nodejs server is running on port ", PORT);
});