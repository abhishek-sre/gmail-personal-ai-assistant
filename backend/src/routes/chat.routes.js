
const express = require("express");

const { sendMessage } = require("../controllers/chat.controller");

const {
  authenticateUser,
} = require("../middleware/auth.middleware");

const router = express.Router();

router.use(authenticateUser);

router.post("/", sendMessage);

module.exports = router;
