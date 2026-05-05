const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const methodOverride = require("method-override");

const User = require("./models/user");
const { urlencoded } = require("body-parser");

mongoose.connect("");

const app = express();

app.use(urlencoded({extended: true}));

app.use(express.static("public"));
app.use(methodOverride("_method"));
app.set("view-engine","ejs");
app.use(session({
    secret: "secretkey",
    resave: false,
    saveUninitialized: false,
}));

app.use(passport.initialize());
app.use(passport.session());

passport.use(new LocalStrategy(User.authenticate?.() || async (username, password, done) => {
    const user = await User.findOne({ username });
    if (!user || user.password !== password) return done(null, false);
    return done(null, user);
}));

passport.serializeUser(done,user => {done(null,user.id)});

passport.deserializeUser(async (id,done)=>{
    const user = await User.findOne({ id });
    return done(null,user);
})

app.use((req,res,next) => {
    res.locals.currentUser = req.user;
})

app.use("/",require("./routes/users"));
app.use("/reviews",require("./routes/review"));

app.listen(300, ()=> console.log("server running at 3000"))