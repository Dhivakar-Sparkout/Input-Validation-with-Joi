const express = require("express");
const router = express.Router();

const validate = require("../validation/validate.middleware");
const { createUserSchema, updateUserSchema, userIdSchema } =
  require("../validation/user.validation");

const userController = require("../controllers/userController");

router.post("/", validate(createUserSchema), userController.createUser);

router.get("/:id", validate(userIdSchema, "params"), userController.getUser);

router.put(
  "/:id",
  validate(userIdSchema, "params"),
  validate(updateUserSchema),
  userController.updateUser
);

router.delete("/:id", validate(userIdSchema, "params"), userController.deleteUser);

module.exports = router;