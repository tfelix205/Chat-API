const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User.js");


const router = express.Router();


//Register
router.post("/register", async (req, res) => {
    try {
        const {email, username, password} = req.body;
        const emailExists = await User.findOne({ email });
        if ( emailExists ) return res.status(400).json({ message: "Email already Exists"});


        const usernameExists =  await User.findOne({ username });
        if ( usernameExists ) return res.status(400).json({ message: "Username already Exists"});


        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            email,
            username,
            password: hashedPassword
        });
        const data = {
            user: user.username,
            createdAt: new Date().toISOString()
        }
        console.log(data)
        res.status(201).json({ 
            message: "User registered successfully",
            data: data
           
        });
        

    } catch (error) {
        console.log(error);
        
        res.status(500).json({
            message:"Registration failed",
            error: error.message
        });
    }
});


router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email })
        if (!user) return res.status(400).json({ message: "Invalid email or password"});
        

        const validPass = await bcrypt.compare(password, user.password);
        if ( !validPass ) res.status(400).json({ message: "Invalid email or password"});


        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        res.json({
            token,
            user: {
                id: user._id,
                email: user.email,
                username: user.username
            }
        });
        
    } catch (error) {
        console.log(error);
        
        res.status(500).json({
            message: "login failed",
            error: error.message
        });
    }
});


router.get("/me", async (req, res) => {
    try {
        const token = req.headers.authorization?.split(" ")[1];
        if ( !token ) return res.status(401).json({ message: "Not authenticated" });

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findById(decoded.id).select("-password");
        res.json(user);
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Invalid token",
            error: error.message
        });
        
    }
});


module.exports = router;