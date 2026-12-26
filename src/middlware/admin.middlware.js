const admin = require("../models/admin");
const jwt = require("jsonwebtoken");
const user = require("../models/user.model");

async function adminverify(req, res, next) {
  const token = req.cookies.token;
  if (!token) {
    return res.status(401).json({ message: "User not logined" });
  }
  try {
    const tokenverify = jwt.verify(token, process.env.JWT_SECRET);
    const adminfind = await admin.findById(tokenverify.id);
    if (adminfind) {
      req.adminjs = adminfind;
      return next();
    }
    if (!adminfind) {
      try {
        const userfind = await user.findById(tokenverify.id);
        if (userfind) {
          req.user = userfind;
          return next();
        }
      } catch (err) {
        return res.status(401).json({ message: "User not found" });
      }
    }
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
}

async function adminn(req, res, next) {
  const token = req.cookies.token;
  if (!token) {
    return res.status(401).json({ message: "User not logined" });
  }
  try {
    const userverify = jwt.verify(token, process.env.JWT_SECRET);
    const userfind = await admin.findById(userverify.id);

    req.adminjs = userfind;
    return next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
}

module.exports = {
  adminverify,
  adminn,
};
