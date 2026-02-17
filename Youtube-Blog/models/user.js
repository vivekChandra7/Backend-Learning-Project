const { createHmac, randomBytes } = require("crypto");
const mongoose = require("mongoose");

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

userSchema.pre("save", function () {
  const user = this;

  if (!user.isModified("password")) {
    return;
  }

  const salt = randomBytes(16).toString("hex");

  const hashedpassword = createHmac("sha256", salt)
    .update(user.password)
    .digest("hex");

  user.salt = salt;
  user.password = hashedpassword;
});
 
// virtual method to compare password
userSchema.static("matchPassword",function(email, password) {

  const user = this.findOne({email});

  if(!user){
    return false;
  }

  const salt = user.salt;
  const hashedpassword = user.password;

  const userProvidedHashedPassword = createHmac("sha256", salt)
  .update(password)
  .digest("hex");
   return {...user,password:undefined ,salt:undefined };

})


const user = mongoose.model("user", userSchema);

module.exports = user;
