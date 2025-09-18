const Supplier = require("../models/Supplier");

// Danh sách supplier
exports.index = async(req, res) => {
    try {
        const suppliers = await Supplier.find();
        res.render("suppliers/index", { suppliers });
    } catch (err) {
        console.error(err);
        res.status(500).send("Error loading suppliers");
    }
};

// Form thêm mới
exports.newForm = (req, res) => {
    res.render("suppliers/form", { supplier: {}, action: "/suppliers/create" });
};

// Tạo mới
exports.create = async(req, res) => {
    console.log("Form data:", req.body); // thêm dòng này để kiểm tra
    try {
        await Supplier.create(req.body);
        res.redirect("/suppliers");
    } catch (err) {
        console.error("Error creating supplier:", err.message);
        res.status(500).send("Error creating supplier: " + err.message);
    }
};

// Form chỉnh sửa
exports.editForm = async(req, res) => {
    try {
        const supplier = await Supplier.findById(req.params.id);
        res.render("suppliers/form", { supplier, action: `/suppliers/${req.params.id}/update` });
    } catch (err) {
        console.error(err);
        res.status(500).send("Error loading edit form");
    }
};

// Cập nhật
exports.update = async(req, res) => {
    try {
        await Supplier.findByIdAndUpdate(req.params.id, req.body);
        res.redirect("/suppliers");
    } catch (err) {
        console.error("Error updating supplier:", err.message);
        res.status(500).send("Error updating supplier: " + err.message);
    }
};

// Xóa
exports.delete = async(req, res) => {
    try {
        await Supplier.findByIdAndDelete(req.params.id);
        res.redirect("/suppliers");
    } catch (err) {
        console.error("Error deleting supplier:", err.message);
        res.status(500).send("Error deleting supplier: " + err.message);
    }
};