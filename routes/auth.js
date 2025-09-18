const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");

// Đăng ký
router.get("/register", (req, res) => res.render("register"));
router.post("/register", authController.register);

// Đăng nhập
router.get("/login", (req, res) => res.render("login"));
router.post("/login", authController.login);

// Đăng xuất
router.get("/logout", authController.logout);

module.exports = router;