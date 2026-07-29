const express = require("express");
const User = require("../models/User");

const router = express.Router();


// Register User
router.post("/register", async (req, res) => {

    try {

        const user = new User(req.body);

        await user.save();

        res.json({
            message: "User registered successfully",
            user
        });

    } catch(error) {

        res.status(500).json(error);

    }

});



// Login User
router.post("/login", async (req, res) => {

    try {

        const user = await User.findOne({

            email: req.body.email,
            password: req.body.password

        });


        if(!user){

            return res.status(400).json({
                message:"Invalid email or password"
            });

        }


        res.json({

            message:"Login successful",
            user

        });


    } catch(error){

        res.status(500).json(error);

    }

});


module.exports = router;