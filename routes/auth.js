const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");

router.get("/register", authController.registerForm);
router.post("/register", authController.register);

router.get("/login", authController.loginForm);
router.post("/login", authController.login);
// Form forgot password
router.get("/forgot", authController.forgotForm);

// Xử lý gửi email reset password (POST)
router.post("/forgot", authController.forgotPassword);
router.get("/logout", authController.logout);

module.exports = router;