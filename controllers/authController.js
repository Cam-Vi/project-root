const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.register = async(req, res) => {
    try {
        const { username, password } = req.body;

        const existUser = await User.findOne({ username });
        if (existUser) {
            return res.status(400).send("User đã tồn tại");
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({ username, password: hashedPassword });
        await newUser.save();

        res.redirect("/login");
    } catch (error) {
        res.status(500).send("Lỗi server");
    }
};

exports.login = async(req, res) => {
    try {
        const { username, password } = req.body;
        const user = await User.findOne({ username });

        if (!user) return res.status(400).send("Sai username hoặc password");

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).send("Sai username hoặc password");

        req.session.user = user;
        res.redirect("/");
    } catch (error) {
        res.status(500).send("Lỗi server");
    }
};

exports.logout = (req, res) => {
    req.session.destroy(() => {
        res.redirect("/login");
    });
};