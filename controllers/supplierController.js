const Supplier = require("../models/Supplier");

// Danh sách nhà cung cấp
exports.getAll = async(req, res) => {
    try {
        const suppliers = await Supplier.find();
        res.render("suppliers/index", { suppliers });
    } catch (err) {
        console.error("❌ Lỗi khi load suppliers:", err);
        res.status(500).send("Error loading suppliers");
    }
};

// Form thêm
exports.newForm = (req, res) => {
    try {
        res.render("suppliers/form", {
            supplier: {},
            action: "/suppliers/create",
        });
    } catch (err) {
        console.error(err);
        res.status(500).send("Error loading new supplier form");
    }
};

// Tạo mới
exports.create = async(req, res) => {
    try {
        await Supplier.create(req.body);
        res.redirect("/suppliers");
    } catch (err) {
        console.error(err);
        res.status(500).send("Error creating supplier");
    }
};

// Form sửa
exports.editForm = async(req, res) => {
    try {
        const supplier = await Supplier.findById(req.params.id);
        res.render("suppliers/form", {
            supplier,
            action: `/suppliers/${req.params.id}/update`,
        });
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
        console.error(err);
        res.status(500).send("Error updating supplier");
    }
};

// Xóa
exports.delete = async(req, res) => {
    try {
        await Supplier.findByIdAndDelete(req.params.id);
        res.redirect("/suppliers");
    } catch (err) {
        console.error(err);
        res.status(500).send("Error deleting supplier");
    }
};