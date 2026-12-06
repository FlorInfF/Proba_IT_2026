import { Router } from "express";
import {
  addComment,
  createVlog,
  deleteVlog,
  getLeaderboard,
  getVlogById,
  listTags,
  listVlogs,
  toggleLike,
  updateVlog,
} from "../controllers/vlogController.js";
import { optionalAuth, requireAuth } from "../middleware/authMiddleware.js";
import { uploadVlogMedia } from "../middleware/uploadMiddleware.js";

const router = Router();

router.get("/", optionalAuth, listVlogs);
router.get("/leaderboard", optionalAuth, getLeaderboard);
router.get("/tags", listTags);
router.get("/:id", optionalAuth, getVlogById);

router.post("/", requireAuth, uploadVlogMedia, createVlog);
router.patch("/:id", requireAuth, updateVlog);
router.delete("/:id", requireAuth, deleteVlog);
router.post("/:id/like", requireAuth, toggleLike);
router.post("/:id/comments", requireAuth, addComment);

export default router;
