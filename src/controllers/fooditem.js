const admin = require("../models/food.models");

async function getfooditem(req, res) {
  console.log("Controller called");
  console.log("Params:", req.params);

  const { id } = req.params;

  console.log("ID:", id);

  try {
    const user = await admin.find({ admin: id }).populate("admin");

    console.log("User:", user);

    return res.status(200).json({
      message: "success",
      user: user,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      message: err.message,
    });
  }
}

module.exports = {
  getfooditem,
};
