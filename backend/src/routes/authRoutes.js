import { Router } from "express";
import { getMe, login, register, updateMe } from "../controllers/authController.js";
import { requireAuth } from "../middleware/authMiddleware.js";
import { uploadAvatar } from "../middleware/uploadMiddleware.js";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.get("/me", requireAuth, getMe);
router.patch("/me", requireAuth, uploadAvatar, updateMe);

export default router;
