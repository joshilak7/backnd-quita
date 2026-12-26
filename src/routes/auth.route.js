const express = require("express");
const {
  register,
  login,
  logout,
  adminregister,
  adminlogin,
  adminlogout,
} = require("../controllers/auth.controller.js");

const router = express.Router();

router.post("/user/register", register);
router.post("/user/login", login);
router.post("/user/logout", logout);

router.post("/admin/register", adminregister);
router.post("/admin/login", adminlogin);
router.post("/admin/logout", adminlogout);

module.exports = router;
