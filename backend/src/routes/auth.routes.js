
const express = require("express");
const { authenticateUser } = require("../middleware/auth.middleware");
const {
  register,
  login,
  logout,
  getCurrentUser
} = require("../controllers/auth.controller");

const router = express.Router();


router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);
router.get("/me", authenticateUser, getCurrentUser);

module.exports = router;
