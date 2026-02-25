const Router = require("express");
const multer = require("multer");
const path = require("path");
const Blog = require("../models/Blog");
const Comment = require("../models/comment");


const router = Router();

/* ---------------- MULTER SETUP ---------------- */

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.resolve("./public/uploads"));
  },
  filename: function (req, file, cb) {
    const cleanName = file.originalname
      .replace(/\s+/g, "-")
      .replace(/[()]/g, "");

    const filename = `${Date.now()}-${cleanName}`;
    cb(null, filename);
  },
});
const upload = multer({ storage });

/* ---------------- ROUTES ---------------- */

router.get("/add-new", (req, res) => {
  return res.render("addBlog", {
    user: req.user,
  });
});

router.get("/:id", async (req, res) => {
  const  blog = await Blog.findById(req.params.id).populate("createdBy");
  const comments = await Comment.find({ blogId: req.params.id }).populate("createdBy");
  console.log("BLOG:", blog);
  console.log("COMMENTS:", comments);
  return res.render("blog", {
    user: req.user,
    blog,
    comments,
  });
});

router.post("/comment/:blogId", async (req, res) => {

  const comment = await Comment.create({
    content: req.body.comment,
    createdBy: req.user._id || req.user.id,
    blogId: req.params.blogId,
  });

  return res.redirect(`/blog/${req.params.blogId}`);
});


router.post("/", upload.single("coverImage"), async (req, res) => {
  try {
    //  Login check
    if (!req.user) {
      return res.send("Login required");
    }

    //  Image check
    if (!req.file) {
      return res.send("Image is required");
    }

    const { title, body } = req.body;

    //  Create blog properly
    const blog = await Blog.create({
      title,
      body,
        createdBy: req.user._id || req.user.id,
      coverImageUrl: `/uploads/${req.file.filename}`,
    });

    //  Redirect to home
    return res.redirect("/");
    
  } catch (error) {
    console.log("BLOG CREATE ERROR:", error);
    return res.send(error.message);
  }
});

module.exports = router;