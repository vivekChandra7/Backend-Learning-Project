const express = require("express");
const URL = require("../models/url");
const { restrictTo } = require("../middlewares/auth");

const router = express.Router();

// // root route
// router.get("/",  async (req, res) => {
//   if (req.user) return res.redirect("/home");
//   res.render("login", { error: null });
// });


// admin route to view all urls
router.get("/admin/urls", restrictTo(['ADMIN']), async (req, res) => {
   const allUrls = await URL.find({});
  res.render("home", {
    urls: allUrls,
  });
});

// HOME route 
router.get("/home", restrictTo(['NORMAL' , 'ADMIN']), async (req, res) => {
   const allUrls = await URL.find({createdBy: req.user._id});
  res.render("home", {
    urls: allUrls,
  });
});

// signup page
router.get("/signup", (req, res) => {
  res.render("signup");
});

// login page
router.get("/login", (req, res) => {
  res.render("login", { error: null });
});

module.exports = router;
