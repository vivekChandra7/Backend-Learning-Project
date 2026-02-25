const { createHmac, randomBytes } = require("crypto");
const mongoose = require("mongoose");
const { createTokenForUser } = require("../Service/authentication");


const { Schema } = mongoose;

const userSchema = new Schema(
  {
    fullName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    salt: {
      type: String,
    },
    password: {
      type: String,
      required: true,
    },
    profileImageUrl: {
      type: String,
      default: "/images/download.png",
    },
    role: {
      type: String,
      enum: ["USER", "ADMIN"],
      default: "USER",
    },
  },
  { timestamps: true }
);


//  HASH PASSWORD BEFORE SAVE
userSchema.pre("save", function () {
  if (!this.isModified("password")) return;

  const salt = randomBytes(16).toString("hex");

  const hashedPassword = createHmac("sha256", salt)
    .update(this.password)
    .digest("hex");

  this.salt = salt;
  this.password = hashedPassword;
});



// 🔎 MATCH PASSWORD
userSchema.static("matchPasswordAndGenerateToken", async function (email, password) {
  const user = await this.findOne({ email });

  if (!user) throw new Error("User not found");

  const hashedPassword = createHmac("sha256", user.salt)
    .update(password)
    .digest("hex");

  if (user.password !== hashedPassword)
    throw new Error("Incorrect password");

   const token = createTokenForUser(user);
   return token;
});

const User = mongoose.model("User", userSchema);

module.exports = User;
