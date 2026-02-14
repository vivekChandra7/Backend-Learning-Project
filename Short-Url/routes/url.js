const express = require("express");
const URL = require("../models/url");
const { handleGenerateNewShortUrl } = require("../controllers/url"); // 👈 FIX

const router = express.Router();

router.get("/", async (req, res) => {
  const urls = await URL.find({});
  res.render("home", { urls });
});
router.post("/generate", handleGenerateNewShortUrl);

module.exports = router;
