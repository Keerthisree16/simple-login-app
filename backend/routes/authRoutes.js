const express = require("express");
const router = express.Router();

const user = {
    email: "test@gmail.com",
    password: "123456"
};

router.post("/login", (req, res) => {
    const { email, password } = req.body;

    if(!email || !password) {
        return res.status(400).json({
            success: false,
            message: "Email and Password are required"
        });
    }

    if (email === user.email && password === user.password) {
        return res.status(200).json({
            success: true,
            message: "Login Succcessful"
        });
    }

    return res.status(401).jsom({
        success: false,
        message: "Invalid email or password"
    });
});

module.exports = router;