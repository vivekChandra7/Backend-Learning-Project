const user = require("../models/user");
const { v4: uuidv4 } = require("uuid");
const { setUser } = require("../service/Auth");

async function handleUserSignup(req, res) {
  const { name, email, password } = req.body;
  await user.create({ name, email, password });
  return res.redirect("/");
}

async function handleUserlogin(req, res) {
  const { email, password } = req.body;

  const foundUser = await user.findOne({ email, password });

  if (!foundUser) return res.render("login", { error: "Invalid credentials" });

 
   const token =  setUser(user);
  res.cookie("token", token );
  return res.redirect("/home");
}

module.exports = { handleUserSignup, handleUserlogin };
