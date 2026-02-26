require("dotenv").config();
const path = require("path");
const express = require("express");
const app = express();
// const port = 8000;
const mongoose = require("mongoose");
const useRouter = require("./routes/user");
const cookieParser = require("cookie-parser");
const blogRouter = require("./routes/blog");

const Blog = require("./models/Blog");
require("./models/user");      // ✅ IMPORTANT
require("./models/comment");   // ✅ IMPORTANT

const {
  checkForAuthenticationCookie,
} = require("./middlewares/authentication");

//  MONGOOSE CONNECTION
mongoose
  .connect(
    process.env.MONGO_URL,
  )
  .then((e) => console.log("MongoDb Connected to vivek's cluster"));

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(checkForAuthenticationCookie("token"));
app.use(express.static(path.resolve("./public")));

app.get("/", async (req, res) => {
  const allBlogs = await Blog.find({});
  res.render("home", {
    user: req.user,
    blogs: allBlogs,
  });
});

app.use("/user", useRouter);
app.use("/blog", blogRouter);

app.listen(process.env.PORT || 8000, () => {
  console.log(`Server is running on port ${process.env.PORT || 8000}`);
});
