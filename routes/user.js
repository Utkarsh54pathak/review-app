const express = require("express");
const passport = require("passport");

const User = require("./models/user");

const router = express.Router();

router/get("/register",(req,res)=>{
    res.render("register");
});

router.post("/register",async (req,res)=>{
    await User.create(req.body);
    res.redirect("/login");
});

router.get("/login",(req,res)=>{
    res.render("login");
});

router.post("/login" , (req,res)=>{
    passport.authenticate("local",{
        successRedirect: "/recipes",
        failureRedirect: "/login"
    })
})

router.get("/logout", (req,res)=>{
    req.logout(()=>{
        res.render("/login");
    })
})
module.exports = router;