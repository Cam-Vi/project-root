const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");

// Danh sách + filter
router.get("/", productController.index);

// Form thêm mới
router.get("/new", productController.newForm);

// Tạo mới
router.post("/create", productController.create);

// Form sửa
router.get("/:id/edit", productController.editForm);

// Cập nhật
router.post("/:id/update", productController.update);

// Xóa
router.post("/:id/delete", productController.delete);

module.exports = router;