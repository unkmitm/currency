const express = require("express");
const router = express.Router();
const { currency } = require("../controllers/currencyController.js");

router.get("/currency", currency);

module.exports = router;
