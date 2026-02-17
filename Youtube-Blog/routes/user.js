const { Router } = require("express");

const user = require("../models/user");

const router = Router();

router.get("/signin", (req, res) => {
  return res.render("signin");
});
router.get("/signup", (req, res) => {
  return res.render("signup");
});

router.post("/signin", async (req, res) => {
  const { email, password } = req.body;
  const isMatched = user.matchpassword(email, password);
  if (!isMatched) {
    
  }
});

router.post("/signup", async (req, res) => {
  const { fullName, email, password } = req.body;
  await user.create({
    fullName,
    email,
    password,
  });
  return res.redirect("/");
});

module.exports = router;
  