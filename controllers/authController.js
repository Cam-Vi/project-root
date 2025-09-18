const User = require("../models/User");
const bcrypt = require("bcrypt");

// Form đăng ký
exports.registerForm = (req, res) => res.render("register");

// Tạo tài khoản
exports.register = async(req, res) => {
    try {
        const { username, email, phone, password } = req.body;
        await User.create({ username, email, phone, password });
        res.redirect("login");
    } catch (err) {
        console.error(err);
        res.status(500).send("Error creating user: " + err.message);
    }
};

// Form đăng nhập
exports.loginForm = (req, res) => res.render("login");

// Xác thực đăng nhập
exports.login = async(req, res) => {
    try {
        const { username, password } = req.body;
        const user = await User.findOne({ username });
        if (!user) return res.send("User not found");

        const isMatch = await user.comparePassword(password);
        if (!isMatch) return res.send("Password incorrect");

        req.session.userId = user._id;
        res.redirect("/products");
    } catch (err) {
        console.error(err);
        res.status(500).send(err.message);
    }
};
// Hiển thị form forgot password
exports.forgotForm = (req, res) => {
    res.render("forgot");
};

// Xử lý gửi link reset password
exports.forgotPassword = async(req, res) => {
    const { email } = req.body;

    // TODO: kiểm tra email có tồn tại trong DB, gửi link reset
    console.log("Email yêu cầu reset:", email);

    res.send(`A password reset link has been sent to ${email} (demo)`);
};
// Logout
exports.logout = (req, res) => {
    req.session.destroy();
    res.redirect("login");
};