require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const app = express();

// Models
const Product = require("./models/Product");
const Supplier = require("./models/Supplier");

// Router
const productRoutes = require("./routes/products"); // routes/products.js
const supplierRoutes = require("./routes/suppliers");
app.use("/suppliers", supplierRoutes);
// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// EJS
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Connect MongoDB
mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/mvc_crud_demo")
    .then(() => console.log("✅ MongoDB connected"))
    .catch(err => console.error(err));

// 🏠 Trang chủ
app.get("/", async(req, res) => {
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

// 📦 Mount product routes
app.use("/products", productRoutes);

// Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));