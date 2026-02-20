const path = require("path");
const express = require("express");
const app = express();
const port = 8000;
const mongoose = require("mongoose");
const useRouter = require("./routes/user");
const cookieParser = require("cookie-parser");
const blogRouter = require("./routes/blog");

const {
  checkForAuthenticationCookie,
} = require("./middlewares/authentication");

//  MONGOOSE CONNECTION
mongoose
  .connect(
    "mongodb+srv://Vivek07:thalavivek@project-1.ludyxbe.mongodb.net/youtube-blog",
  )
  .then((e) => console.log("MongoDb Connected to vivek's cluster"));

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(checkForAuthenticationCookie("token"));

app.get("/", (req, res) => {
  res.render("home", {
    user: req.user,
  });
});

app.use("/user", useRouter);
app.use("/blog", blogRouter);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
