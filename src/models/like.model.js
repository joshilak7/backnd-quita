const mongoose = require("mongoose");

const like = new mongoose.Schema({
  food: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Food",
    require: true,
  },

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "newadmin",
    require: true,
  },
});

const nlike = mongoose.model("nlike", like);

module.exports = {
  nlike,
};
