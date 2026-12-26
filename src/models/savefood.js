const mongoose = require("mongoose");

const foodsave = new mongoose.Schema({
  food: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Food",
  },

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "newadmin",
  },
});

const nsave = mongoose.model("nsave", foodsave);

module.exports = {
  nsave,
};
