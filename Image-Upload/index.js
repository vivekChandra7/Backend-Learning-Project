const path = require("path");        // Built-in Node module
const express = require("express");
const multer = require("multer");      // For handling multipart/form-data (file uploads)

const app = express();
const PORT = 8000;

app.use(express.urlencoded({ extended: true }));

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

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
     return cb (null , "./uploads");

  },
  filename: (req, file, cb) => {
   return cb (null , `${Date.now()}-${file.originalname}`);
  } 
});

// install multer using npm install multer
const upload = multer({
  storage: storage,
})
// Image Upload Route
app.post("/upload", upload.single("profileimage"), (req, res) => {
  console.log(req.body);
  console.log(req.file);
  return res.render("homepage");
});

// Server Start
app.listen(PORT, () => {
  console.log(`Server Started at PORT: ${PORT}`);
});
