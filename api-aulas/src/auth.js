import dotenv from "dotenv"
dotenv.config();

export const user = {
    name: "Zezinho Silva",
    email: "zezinho@example.com",
    password: "password"
}

export const PRIVATE_KEY = process.env.PRIVATE_KEY;