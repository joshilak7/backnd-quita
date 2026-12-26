const mongoose = require("mongoose");

const foodschema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  video: {
    type: String,
    required: true,
  },

  description: {
    type: String,
    required: true,
  },

  admin: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "newadmin",
  },

  adminname: {
    type: String,
  },

  likecount: {
    type: Number,
    default: 0,
  },
});

const Food = mongoose.model("Food", foodschema);

module.exports = Food;
