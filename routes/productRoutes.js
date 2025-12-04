const express = require("express");
const router = express.Router();

const validate = require("../validation/validate.middleware");
const {
  createProductSchema,
  updateProductSchema,
  productIdSchema
} = require("../validation/product.validation");

const productController = require("../controllers/productController");

router.post("/", validate(createProductSchema), productController.createProduct);

router.get("/:id", validate(productIdSchema, "params"), productController.getProduct);

router.put(
  "/:id",
  validate(productIdSchema, "params"),
  validate(updateProductSchema),
  productController.updateProduct
);

router.delete("/:id", validate(productIdSchema, "params"), productController.deleteProduct);

module.exports = router;