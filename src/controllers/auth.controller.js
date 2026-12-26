const userdb = require("../models/user.model.js");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const admin = require("../models/admin.js");

async function register(req, res) {
  const { fullname, email, password } = req.body;
  const user = await userdb.findOne({ email });
  if (user) {
    return res.status(400).json({ message: "User already exists" });
  } else {
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new userdb({
      fullname,
      email,
      password: hashedPassword,
    });
    await newUser.save();
    const token = jwt.sign(
      { id: newUser._id, email: newUser.email },
      process.env.JWT_SECRET,
    );
    res.cookie("token", token);
    return res.status(201).json({
      message: "User registered successfully",
      token,
      user: {
        id: newUser._id,
        fullname: newUser.fullname,
        email: newUser.email,
      },
    });
  }
}

async function login(req, res) {
  const { email, password } = req.body;
  const user = await userdb.findOne({ email });
  if (!user) {
    return res.status(401).json({ message: "user not registed" });
  } else {
    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({ message: "Invalid email or password" });
    } else {
      const token = jwt.sign(
        { id: user._id, email: user.email },
        process.env.JWT_SECRET,
      );
      res.cookie("token", token);
      return res.status(201).json({
        message: "User registered successfully",
        token,
        user: {
          id: user._id,
          fullname: user.fullname,
          email: user.email,
        },
      });
    }
  }
}

async function logout(req, res) {
  const token = req.cookies.token;
  if (!token) {
    return res.status(401).json({ message: "User not logged in" });
  }
  res.clearCookie("token");
  return res.status(201).json({
    message: "User logout successfully",
  });
}

async function adminregister(req, res) {
  try {
    const { name, email, password } = req.body;

    const adminuser = await admin.findOne({ email });

    if (adminuser) {
      return res.status(409).json({
        message: "User already exists",
      });
    }

    const adminpassword = await bcrypt.hash(password, 10);

    const newadmin = new admin({
      name,
      email,
      password: adminpassword,
    });

    await newadmin.save();

    const token = jwt.sign(
      { id: newadmin._id, name: newadmin.name, email: newadmin.email },
      process.env.JWT_SECRET,
    );

    res.cookie("token", token);

    return res.status(201).json({
      message: "Admin registered successfully",
      token,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: err.message });
  }
}

async function adminlogin(req, res) {
  const { email, password } = req.body;
  const adminuser = await admin.findOne({ email });
  if (!adminuser) {
    return res.status(401).json({ message: "Admin not registered" });
  } else {
    const match = await bcrypt.compare(password, adminuser.password);
    if (!match) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
    const token = jwt.sign(
      { id: adminuser._id, name: adminuser.name, email: adminuser.email },
      process.env.JWT_SECRET,
    );
    res.cookie("token", token);
    return res.status(201).json({
      message: "Admin logged in successfully",
      token,
    });
  }
}

async function adminlogout(req, res) {
  const token = req.cookies.token;
  if (!token) {
    return res.status(401).json({ message: "Admin not logged in" });
  }
  res.clearCookie("token");
  return res.status(201).json({
    message: "Admin logout successfully",
  });
}

module.exports = {
  register,
  login,
  logout,
  adminregister,
  adminlogin,
  adminlogout,
};
