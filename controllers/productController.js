const Product = require("../models/Product");
const Supplier = require("../models/Supplier");

// 📌 Danh sách + filter
exports.index = async(req, res) => {
    try {
        const search = req.query.search || "";
        const supplierId = req.query.supplierId || "all";

        let filter = {};
        if (search) filter.name = new RegExp(search, "i");
        if (supplierId !== "all") filter.supplierId = supplierId;

        const products = await Product.find(filter).populate("supplierId");
        const suppliers = await Supplier.find();

        res.render("products/index", { products, suppliers, search, supplierId });
    } catch (err) {
        console.error(err);
        res.status(500).send("Error loading products");
    }
};

// 📌 Form thêm mới
exports.newForm = async(req, res) => {
    try {
        const suppliers = await Supplier.find();
        res.render("products/form", {
            product: {},
            suppliers,
            action: "/products/create",
        });
    } catch (err) {
        console.error(err);
        res.status(500).send("Error loading form");
    }
};

// 📌 Tạo mới
exports.create = async(req, res) => {
    try {
        await Product.create(req.body);
        res.redirect("/products");
    } catch (err) {
        console.error(err);
        res.status(500).send("Error creating product");
    }
};

// 📌 Form sửa
exports.editForm = async(req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        const suppliers = await Supplier.find();
        res.render("products/form", {
            product,
            suppliers,
            action: `/products/${req.params.id}/update`,
        });
    } catch (err) {
        console.error(err);
        res.status(500).send("Error loading edit form");
    }
};

// 📌 Cập nhật
exports.update = async(req, res) => {
    try {
        await Product.findByIdAndUpdate(req.params.id, req.body);
        res.redirect("/products");
    } catch (err) {
        console.error(err);
        res.status(500).send("Error updating product");
    }
};

// 📌 Xóa
exports.delete = async(req, res) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        res.redirect("/products");
    } catch (err) {
        console.error(err);
        res.status(500).send("Error deleting product");
    }
};