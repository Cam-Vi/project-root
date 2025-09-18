const Supplier = require("../models/Supplier");

// Trang danh sách nhà cung cấp
exports.index = async(req, res) => {
    const suppliers = await Supplier.find();
    res.render("suppliers/index", { suppliers });
};

// Form thêm nhà cung cấp
exports.newForm = (req, res) => {
    res.render("suppliers/form", { supplier: {}, action: "/suppliers/create" });
};

// Tạo mới
exports.create = async(req, res) => {
    try {
        await Supplier.create(req.body);
        res.redirect("/suppliers");
    } catch (err) {
        console.error("Error creating supplier:", err.message);
        res.status(500).send("Error creating supplier: " + err.message);
    }
};

// Form sửa
exports.editForm = async(req, res) => {
    const supplier = await Supplier.findById(req.params.id);
    res.render("suppliers/form", { supplier, action: `/suppliers/${req.params.id}/update` });
};

// Cập nhật
exports.update = async(req, res) => {
    await Supplier.findByIdAndUpdate(req.params.id, req.body);
    res.redirect("/suppliers");
};

// Xóa
exports.delete = async(req, res) => {
    await Supplier.findByIdAndDelete(req.params.id);
    res.redirect("/suppliers");
};