import express from "express";
import {
  createAlertHandler,
  deleteAlertHandler,
  getAlertById,
  getAlerts,
  updateAlertHandler,
} from "../controllers/alertController.js";
import { authorize, protect } from "../middleware/authMiddleware.js";
import { validateBody } from "../middleware/validateRequest.js";
import {
  validateCreateAlert,
  validateUpdateAlert,
} from "../utils/validator.js";

const router = express.Router();

router.get("/", getAlerts);
router.get("/:id", getAlertById);
router.post(
  "/",
  protect,
  authorize("admin", "responder"),
  validateBody(validateCreateAlert),
  createAlertHandler
);
router.put(
  "/:id",
  protect,
  authorize("admin", "responder"),
  validateBody(validateUpdateAlert),
  updateAlertHandler
);
router.delete("/:id", protect, authorize("admin"), deleteAlertHandler);

export default router;
