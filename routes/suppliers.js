const express = require("express");
const router = express.Router();
const supplierController = require("../controllers/supplierController");

// Danh sách
router.get("/", supplierController.index);

// Thêm mới
router.get("/new", supplierController.newForm);
router.post("/create", supplierController.create);

// Chỉnh sửa
router.get("/:id/edit", supplierController.editForm);
router.post("/:id/update", supplierController.update);

// Xóa
router.post("/:id/delete", supplierController.delete);

module.exports = router;