import { Router } from "express";
import {
  register,
  login,
  logout,
  getMe,
  updateProfile,
  changePassword,
} from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authLimiter } from "../middleware/rateLimiter.js";
import { validateBody } from "../middleware/validateRequest.js";
import {
  validateRegister,
  validateLogin,
  validateUpdateProfile,
  validateChangePassword,
} from "../utils/validator.js";

const router = Router();

router.post("/register", authLimiter, validateBody(validateRegister), register);
router.post("/login", authLimiter, validateBody(validateLogin), login);
router.post("/logout", logout);
router.get("/me", protect, getMe);
router.put("/me", protect, validateBody(validateUpdateProfile), updateProfile);
router.put(
  "/change-password",
  protect,
  validateBody(validateChangePassword),
  changePassword
);

export default router;
