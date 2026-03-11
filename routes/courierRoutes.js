const express = require("express");
const router = express.Router();
const { addCourier } = require("../controller/courierController");

router.post('/add', addCourier);

module.exports = router;
