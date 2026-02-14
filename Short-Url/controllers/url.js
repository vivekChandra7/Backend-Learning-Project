const shortid = require("shortid");
const URL = require("../models/url");

async function handleGenerateNewShortUrl(req, res) {
  const { url } = req.body;

  if (!url) {
    return res.status(400).json({ error: "url is required" });
  }

  const shortId = shortid.generate();

  await URL.create({
    shortId,
    redirectUrl: url,
    visitHistory: [],
    createdBy: req.user._id, //  Associate URL with the logged-in user
  });

 
  const urls = await URL.find({});

  return res.render("home", {
    id: shortId,
    urls,
  });
}

async function handleGetAnalytics(req, res) {
  const { shortId } = req.params;
  const result = await URL.findOne({ shortId });

  return res.json({
    totalClicks: result.visitHistory.length,
    analytics: result.visitHistory,
  });
}

module.exports = {
  handleGenerateNewShortUrl,
  handleGetAnalytics,
};
