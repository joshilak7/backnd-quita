const express = require("express");
const foodcn = require("../controllers/createfood");
const foodmiddlware = require("../middlware/admin.middlware");
const multer = require("multer");

const router = express.Router();

const un = multer({ storage: multer.memoryStorage() });

router.post(
  "/food",
  foodmiddlware.adminn,
  un.single("video"),
  foodcn.createfood,
);

router.get("/food", foodmiddlware.adminn, foodcn.getitem);

module.exports = router;
