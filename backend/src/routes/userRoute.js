import express from "express";
import {
  changeUserRole,
  changeUserStatus,
  getAllUsers,
} from "../controllers/userController.js";
import { authorize, protect } from "../middleware/authMiddleware.js";
import { validateBody } from "../middleware/validateRequest.js";
import {
  validateRoleUpdate,
  validateStatusUpdate,
} from "../utils/validator.js";

const router = express.Router();

router.use(protect, authorize("admin"));

router.get("/", getAllUsers);
router.patch("/:id/role", validateBody(validateRoleUpdate), changeUserRole);
router.patch("/:id/status", validateBody(validateStatusUpdate), changeUserStatus);

export default router;
