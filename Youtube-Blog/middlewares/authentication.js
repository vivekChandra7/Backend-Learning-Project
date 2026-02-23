const jwt = require("jsonwebtoken");

const secret = "$uperman@123";

function createTokenForUser(user) {
  const payload = {
    _id: user._id,   // ✅ CORRECT
    fullName: user.fullName,
    email: user.email,
    role: user.role,
  };

  return jwt.sign(payload, secret);
}
function validateToken(token) {
  return jwt.verify(token, secret);
}

function checkForAuthenticationCookie(cookieName) {
  return function (req, res, next) {
    const token = req.cookies[cookieName];

    if (!token) {
      return next();
    }

    try {
      const userPayload = validateToken(token);
      req.user = userPayload;
      res.locals.user = userPayload;
    } catch (error) {
      console.log("Invalid token");
    }

    return next();
  };
}

module.exports = {
  createTokenForUser,
  validateToken,
  checkForAuthenticationCookie,
};
