const path = require("path");        // Built-in Node module
const express = require("express");

const app = express();
const PORT = 8000;

// View Engine Setup
app.set("view engine", "ejs");

// Views folder ka absolute path set kar rahe hain
app.set("views", path.resolve("./views"));

// Middleware
app.use(express.json());

// Route
app.get("/", (req, res) => {
  return res.render("homepage");
});

// Server Start
app.listen(PORT, () => {
  console.log(`Server Started at PORT: ${PORT}`);
});
