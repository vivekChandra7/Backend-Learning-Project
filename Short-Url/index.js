require("dotenv").config();
const express = require("express");
const connectToDatabase = require("./connect");
const path = require("path");
const URL = require("./models/url");
const cookieParser = require("cookie-parser");

const app = express();
const PORT = process.env.PORT || 8000;

const urlRouter = require("./routes/url");
const staticRouter = require("./routes/staticRouter");
const userRouter = require("./routes/user");
const { checkForAuthentication , restrictTo } = require("./middlewares/auth");

// middlewares
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// DB connection
connectToDatabase(process.env.MONGODB_URI);

// EJS setup
app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

// routes
app.use(checkForAuthentication);


app.use("/", checkForAuthentication, staticRouter);
app.use("/url",restrictTo(["NORMAL" ,"ADMIN"]), urlRouter);
app.use("/user", userRouter);

// redirect short url
app.get("/:shortId", async (req, res) => {
  const { shortId } = req.params;

  const entry = await URL.findOneAndUpdate(
    { shortId },
    { $push: { visitHistory: { timestamp: Date.now() } } }
  );

  if (!entry) return res.status(404).send("Short URL not found");

  res.redirect(entry.redirectUrl);
});

// server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
