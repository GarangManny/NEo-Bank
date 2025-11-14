const jwt = require("jsonwebtoken");
require("dotenv").config();

const secretKey = process.env.JWT_SECRET || "JWT_SECRET";

function signUserToken(user) {
  return jwt.sign(
    {
      id: user._id,
      phone: user.phoneNo,
      name: user.name
    },
    secretKey,
    { expiresIn: "7d" }
  );
}

module.exports = {
  signUserToken
};
