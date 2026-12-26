const mongoose = require("mongoose");

const adminfood = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

const newadmin = mongoose.model("newadmin", adminfood);

module.exports = newadmin;
