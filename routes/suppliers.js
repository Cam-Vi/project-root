const express = require("express");
const router = express.Router();
const supplierController = require("../controllers/supplierController");

router.get("/", supplierController.index);
router.get("/new", supplierController.newForm);
router.post("/create", supplierController.create);
router.get("/:id/edit", supplierController.editForm);
router.post("/:id/update", supplierController.update);
router.post("/:id/delete", supplierController.delete);

module.exports = router;