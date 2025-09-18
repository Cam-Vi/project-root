require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const session = require("express-session");

const app = express();

// Models
const Product = require("./models/Product");
const Supplier = require("./models/Supplier");
const User = require("./models/User");

// Router
const productRoutes = require("./routes/products");
const supplierRoutes = require("./routes/suppliers");
const authRoutes = require("./routes/auth");

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// EJS
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Session setup
app.use(session({
    secret: process.env.SESSION_SECRET || "secretkey",
    resave: false,
    saveUninitialized: false
}));

// Connect MongoDB
mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/mvc_crud_demo")
    .then(() => console.log("✅ MongoDB connected"))
    .catch(err => console.error(err));

// Middleware kiểm tra login
const ensureAuthenticated = (req, res, next) => {
    if (req.session.userId) return next();
    res.redirect("/auth/login");
};

// Routes Auth
app.use("/auth", authRoutes);

// 🏠 Trang chủ
app.get("/", ensureAuthenticated, async(req, res) => {
    try {
        const { search, supplier } = req.query;
        let filter = {};
        if (search) filter.name = new RegExp(search, "i");
        if (supplier) filter.supplierId = supplier;

        const products = await Product.find(filter).populate("supplierId");
        const suppliers = await Supplier.find();

        res.render("index", { products, suppliers, search, supplier });
    } catch (err) {
        console.error(err);
        res.status(500).send("❌ Server error");
    }
});

// 📦 Mount product & supplier routes (có bảo vệ login)
app.use("/products", ensureAuthenticated, productRoutes);
app.use("/suppliers", ensureAuthenticated, supplierRoutes);

// Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));