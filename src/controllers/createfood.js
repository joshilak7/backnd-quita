const foodmodel = require("../models/food.models");
const serviec = require("../services/cloud");
const { v4: uuidv4 } = require("uuid");
const { nlike } = require("../models/like.model");
const { nsave } = require("../models/savefood");

const fileName = uuidv4();

async function createfood(req, res) {
  try {
    const fileuploade = await serviec.fileupload(req.file.buffer, fileName);

    const NewItem = await foodmodel.create({
      name: req.body.name,
      description: req.body.description,
      video: fileuploade.url,
      admin: req.adminjs._id,
      adminname: req.adminjs.name,
    });

    return res.status(201).json({
      message: "add successfully",
      food: NewItem,
    });
  } catch (err) {
    if (!req.file) {
      return res.status(401).json({
        message: "No file uploaded",
      });
    }
  }
}

async function getitem(req, res) {
  const finditem = await foodmodel.find();
  return res.status(201).json({
    message: "item fetch",
    finditem: finditem,
  });
}

async function likeitem(req, res) {
  const { food } = req.body;
  const userid = req.user?._id;
  const adminid = req.adminjs?._id;
  const adus = userid || adminid;
  const likefood = await nlike.findOne({
    food,
    user: adus,
  });

  if (likefood) {
    await nlike.findOneAndDelete({
      food,
      user: adus,
    });
    await foodmodel.findByIdAndUpdate(food, {
      $inc: { likecount: -1 },
    });
    return res.status(201).json({
      message: "no add",
    });
  }
  await nlike.create({
    food,
    user: adus,
  });
  await foodmodel.findByIdAndUpdate(food, {
    $inc: { likecount: 1 },
  });
  return res.status(201).json({
    message: "add successfully",
  });
}

async function savefood(req, res) {
  const { food } = req.body;
  const user = req.user?._id;
  const admin = req.adminjs?._id;
  const adus = user || admin;
  const foodsave = await nsave.findOne({
    food,
    user: adus,
  });

  if (foodsave) {
    await nsave.findOneAndDelete({
      food,
      user: adus,
    });
    return res.status(201).json({
      message: "add successfully",
    });
  }
  await nsave.create({
    food,
    user: adus,
  });
  return res.status(201).json({
    message: "add successfully",
  });
}

async function getfooditem(req, res) {
  const user = req.user?._id;
  const admin = req.adminjs?._id;
  const adus = user || admin;
  try {
    const fooditem = await nsave.find({ user: adus }).populate("food");

    return res.status(201).json({
      message: "success",
      fooditem: fooditem,
    });
  } catch (err) {
    return res.status(500).json({
      message: "Error fetching food items",
    });
  }
}

async function deletefood(req, res) {
  const { food } = req.body;
  const admin = req.adminjs?._id;
  const adus = admin;

  try {
    await nsave.findOneAndDelete({
      food,
      user: adus,
    });

    return res.status(201).json({
      message: "Food item deleted successfully",
    });
  } catch (err) {
    return res.status(500).json({
      message: "Error deleting food item",
    });
  }
}

module.exports = {
  createfood,
  getitem,
  likeitem,
  savefood,
  getfooditem,
  deletefood,
};
