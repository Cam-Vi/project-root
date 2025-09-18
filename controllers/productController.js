const Product = require("../models/Product");
const Supplier = require("../models/Supplier");

exports.index = async(req, res) => {
    try {
        const search = req.query.search || "";
        const supplier = req.query.supplier || "";

        let filter = {};
        if (search) filter.name = new RegExp(search, "i");
        if (supplier) filter.supplierId = supplier;

        const suppliers = await Supplier.find();
        const products = await Product.find(filter).populate("supplierId");

        console.log("Products from DB:", products); // debug

        res.render("index", { products, suppliers, search, supplier });
    } catch (err) {
        console.error("Error loading products:", err);
        res.status(500).send("Error loading products");
    }
};