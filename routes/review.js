const express = require("express");
const Review = require("../models/review");

const router = express.Router();

function isLoggedIn(req, res, next) {
    if (req.isAuthenticated()) return next();
    res.redirect("/login");
}


router.get("/", isLoggedIn, async (req, res) => {
    const review = await Review.find();
    res.render("review", { review });
});


router.get("/new", isLoggedIn, (req, res) => {
    res.render("new-review");
});


router.post("/", isLoggedIn, async (req, res) => {
    let data = req.body;
    await Review.create(data);
    res.redirect("/review");
});


router.get("/:id", isLoggedIn, async (req, res) => {
    const review= await Review.findById(req.params.id);
    res.render("show-review", { review });
});


router.get("/:id/edit", isLoggedIn, async (req, res) => {
    const review = await Review.findById(req.params.id);
    res.render("edit-review", { review });
});


router.put("/:id", isLoggedIn, async (req, res) => {
    let data = req.body;
    delete data.bookTitle;
    await Review.findByIdAndUpdate(req.params.id, data);
    res.redirect("/review/" + req.params.id);
});


router.delete("/:id", isLoggedIn, async (req, res) => {
    await Review.findByIdAndDelete(req.params.id);
    res.redirect("/review");
});

module.exports = router;