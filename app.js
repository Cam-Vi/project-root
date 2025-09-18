require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const Product = require("./models/Product");
const Supplier = require("./models/Supplier");

const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// EJS
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Kết nối DB
mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/mvc_crud_demo")
    .then(() => console.log("✅ MongoDB connected"))
    .catch(err => console.error(err));

// 📌 Trang chủ: search + filter
app.get("/", async(req, res) => {
    try {
        const { search, supplier } = req.query;
        let filter = {};

        if (search) {
            filter.name = new RegExp(search, "i");
        }
        if (supplier) {
            filter.supplierId = supplier;
        }

        const products = await Product.find(filter).populate("supplierId");
        const suppliers = await Supplier.find();

        res.render("index", {
            title: "Home",
            products,
            suppliers,
            search,
            supplier
        });
    } catch (err) {
        res.status(500).send("❌ Server error: " + err.message);
    }
});

// Seed dữ liệu mẫu
app.get("/seed", async(req, res) => {
    await Supplier.deleteMany({});
    await Product.deleteMany({});

    const supplierA = new Supplier({ name: "Apple" });
    const supplierS = new Supplier({ name: "Samsung" });
    await supplierA.save();
    await supplierS.save();

    await Product.create([
        { name: "iPhone 15", price: 999, supplierId: supplierA._id },
        { name: "Galaxy S24", price: 899, supplierId: supplierS._id }
    ]);

    res.send("✅ Seed data created");
});

// Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));