const express = require("express");
const item = require("../controllers/fooditem");
const { insertMany } = require("../models/admin");
const authmidlleware = require("../middlware/admin.middlware");
const food = require("../controllers/createfood");

const router = express.Router();

router.get("/food/item/:id", authmidlleware.adminverify, item.getfooditem);

router.post("/like", authmidlleware.adminverify, food.likeitem);

router.post("/save", authmidlleware.adminverify, food.savefood);

router.get("/save", authmidlleware.adminverify, food.getfooditem);

router.delete("/delete", authmidlleware.adminverify, food.deletefood);

module.exports = router;
