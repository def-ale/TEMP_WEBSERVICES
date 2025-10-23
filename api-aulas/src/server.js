import express from "express";
import jsonwebtoken from "jsonwebtoken";
import { user, PRIVATE_KEY } from "./auth.js";
import dotenv from "dotenv";

dotenv.config();
const port = process.env.PORT || 45678;
const api = express();
api.use(express.json());

// Routes
api.get("/", (_, res)=>{
    res.status(200).send({
        message: "This is a public route."
    })
});

api.get("/login", (req, res)=> {
    const [, hash] = req.headers.authorization?.split(" ") || ["", ""];
    const [email, password] = Buffer.from(hash, "base64").toString().split(":");

    try {
        const correctPassword =
          email === "zezinho@example.com" && password === "123456"

        if(!correctPassword){
            return res.status(401).send({
                message: "Invalid User/Password"
            })
        }

        const token = jsonwebtoken.toString(
            {user: JSON.stringify(user)},
            PRIVATE_KEY,
            {expiresIn: "60m"}
        )

        return res.status(200).json({data: {user, token}});   
    } catch (error) {
        return res.status(200).send(error);
    }
});

api.use("/{*any}", tokenValidated);

api.get("private", (req, res)=> {
    const {user} = req.headers;
    const currentUser = JSON.parse(user);

    return res.status(200).send({
        message: "This is a private route.",
        data: currentUser
    })
})

api.listen(port, ()=>{
    console.log(`API listening port: ${port}`);
});