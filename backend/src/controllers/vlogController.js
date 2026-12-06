import fs from "fs";
import path from "path";
import Fuse from "fuse.js";
import mongoose from "mongoose";
import { UPLOADS_DIR } from "../middleware/uploadMiddleware.js";
import Vlog from "../models/Vlog.js";

function parseTags(rawTags) {
  if (!rawTags) return [];
  let list = [];
  if (Array.isArray(rawTags)) {
    list = rawTags;
  } else if (typeof rawTags === "string") {
    const trimmed = rawTags.trim();
    if (trimmed.startsWith("[")) {
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) list = parsed;
      } catch {
        list = trimmed.split(",");
      }
    } else {
      list = trimmed.split(",");
    }
  }

  return [...new Set(list.map((tag) => String(tag).trim()).filter(Boolean))];
}

function serializeVlog(vlog, userId) {
  const obj = vlog.toObject ? vlog.toObject() : vlog;
  const likesArray = Array.isArray(obj.likes) ? obj.likes : [];
  const isLiked = userId
    ? likesArray.some((id) => id.toString() === userId.toString())
    : false;

  const { likes: _likes, viewerKeys: _viewerKeys, ...rest } = obj;
  return {
    ...rest,
    isLiked,
  };
}

function removeLocalUpload(fileUrl) {
  if (!fileUrl || !fileUrl.startsWith("/uploads/")) return;
  const filename = path.basename(fileUrl);
  const fullPath = path.join(UPLOADS_DIR, filename);
  if (fs.existsSync(fullPath)) {
    fs.unlinkSync(fullPath);
  }
}

/** GET /api/vlogs */
export async function listVlogs(req, res, next) {
  try {
    const { search, tags, author } = req.query;
    const filter = {};

    if (author === "me") {
      if (!req.user) {
        return res.status(401).json({ message: "Authentication required." });
      }
      filter.author = req.user.id;
    }

    const docs = await Vlog.find(filter)
      .sort({ createdAt: -1 })
      .populate("author", "fullName avatarUrl");

    let results = docs.map((v) => serializeVlog(v, req.user?.id));

    if (tags?.trim()) {
      const tagList = tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);
      if (tagList.length > 0) {
        results = results.filter((vlog) => {
          const fuse = new Fuse(vlog.tags || [], {
            threshold: 0.35,
            ignoreLocation: true,
          });
          return tagList.some((selected) => fuse.search(selected).length > 0);
        });
      }
    }

    if (search?.trim()) {
      const fuse = new Fuse(results, {
        keys: ["title", "description", "tags"],
        threshold: 0.4,
        ignoreLocation: true,
      });
      results = fuse.search(search.trim()).map((r) => r.item);
    }

    return res.status(200).json({ vlogs: results });
  } catch (err) {
    return next(err);
  }
}

/** GET /api/vlogs/leaderboard */
export async function getLeaderboard(req, res, next) {
  try {
    const vlogs = await Vlog.find({})
      .sort({ likesCount: -1, createdAt: -1 })
      .limit(3)
      .populate("author", "fullName avatarUrl");

    return res.status(200).json({
      vlogs: vlogs.map((v) => serializeVlog(v, req.user?.id)),
    });
  } catch (err) {
    return next(err);
  }
}

/** GET /api/vlogs/tags */
export async function listTags(req, res, next) {
  try {
    const query = req.query.q?.trim() || "";
    const allTags = await Vlog.distinct("tags");
    const cleanTags = allTags
      .filter((t) => typeof t === "string" && t.trim())
      .sort((a, b) => a.localeCompare(b));

    if (!query) {
      return res.status(200).json({ tags: cleanTags });
    }

    const fuse = new Fuse(cleanTags, {
      threshold: 0.4,
      ignoreLocation: true,
    });

    return res.status(200).json({
      tags: fuse.search(query).map((r) => r.item),
    });
  } catch (err) {
    return next(err);
  }
}

/** GET /api/vlogs/:id */
export async function getVlogById(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid vlog ID." });
    }

    const viewerKey = req.user ? `user:${req.user.id}` : `ip:${req.ip}`;

    let vlog = await Vlog.findOneAndUpdate(
      { _id: id, viewerKeys: { $ne: viewerKey } },
      { $addToSet: { viewerKeys: viewerKey }, $inc: { views: 1 } },
      { new: true }
    )
      .populate("author", "fullName avatarUrl")
      .populate("comments.author", "fullName avatarUrl");

    if (!vlog) {
      vlog = await Vlog.findById(id)
        .populate("author", "fullName avatarUrl")
        .populate("comments.author", "fullName avatarUrl");
    }

    if (!vlog) {
      return res.status(404).json({ message: "Vlog not found." });
    }

    return res.status(200).json({
      vlog: serializeVlog(vlog, req.user?.id),
    });
  } catch (err) {
    return next(err);
  }
}

/** POST /api/vlogs */
export async function createVlog(req, res, next) {
  try {
    const { title, description, tags, videoUrl: bodyVideoUrl, thumbnailUrl: bodyThumbUrl } =
      req.body;

    if (!title?.trim() || !description?.trim()) {
      return res.status(400).json({ message: "Title and description are required." });
    }

    const videoFile = req.files?.video?.[0];
    const thumbFile = req.files?.thumbnail?.[0];

    const videoUrl = videoFile ? `/uploads/${videoFile.filename}` : (bodyVideoUrl || "").trim();
    const thumbnailUrl = thumbFile
      ? `/uploads/${thumbFile.filename}`
      : (bodyThumbUrl || "").trim();

    const vlog = await Vlog.create({
      title: title.trim(),
      description: description.trim(),
      tags: parseTags(tags),
      videoUrl,
      thumbnailUrl,
      author: req.user.id,
    });

    await vlog.populate("author", "fullName avatarUrl");

    return res.status(201).json({
      message: "Vlog created successfully.",
      vlog: serializeVlog(vlog, req.user.id),
    });
  } catch (err) {
    return next(err);
  }
}

/** PATCH /api/vlogs/:id */
export async function updateVlog(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid vlog ID." });
    }

    const vlog = await Vlog.findById(id);
    if (!vlog) {
      return res.status(404).json({ message: "Vlog not found." });
    }

    const isOwner = vlog.author.toString() === req.user.id;
    const isAdmin = req.user.role === "admin";
    if (!isOwner && !isAdmin) {
      return res.status(403).json({ message: "You are not authorized to edit this vlog." });
    }

    const { title, description, tags } = req.body;
    if (title !== undefined) {
      if (!title.trim()) {
        return res.status(400).json({ message: "Title cannot be empty." });
      }
      vlog.title = title.trim();
    }
    if (description !== undefined) {
      if (!description.trim()) {
        return res.status(400).json({ message: "Description cannot be empty." });
      }
      vlog.description = description.trim();
    }
    if (tags !== undefined) {
      vlog.tags = parseTags(tags);
    }

    await vlog.save();
    await vlog.populate("author", "fullName avatarUrl");

    return res.status(200).json({
      vlog: serializeVlog(vlog, req.user.id),
    });
  } catch (err) {
    return next(err);
  }
}

/** DELETE /api/vlogs/:id */
export async function deleteVlog(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid vlog ID." });
    }

    const vlog = await Vlog.findById(id);
    if (!vlog) {
      return res.status(404).json({ message: "Vlog not found." });
    }

    const isOwner = vlog.author.toString() === req.user.id;
    const isAdmin = req.user.role === "admin";
    if (!isOwner && !isAdmin) {
      return res.status(403).json({ message: "You are not authorized to delete this vlog." });
    }

    removeLocalUpload(vlog.videoUrl);
    removeLocalUpload(vlog.thumbnailUrl);
    await vlog.deleteOne();

    return res.status(200).json({ message: "Vlog deleted successfully." });
  } catch (err) {
    return next(err);
  }
}

/** POST /api/vlogs/:id/like */
export async function toggleLike(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid vlog ID." });
    }

    const vlog = await Vlog.findById(id);
    if (!vlog) {
      return res.status(404).json({ message: "Vlog not found." });
    }

    const alreadyLiked = vlog.likes.some(
      (userId) => userId.toString() === req.user.id
    );

    if (alreadyLiked) {
      vlog.likes = vlog.likes.filter((userId) => userId.toString() !== req.user.id);
    } else {
      vlog.likes.push(req.user.id);
    }

    vlog.likesCount = vlog.likes.length;
    await vlog.save();

    return res.status(200).json({
      liked: !alreadyLiked,
      likesCount: vlog.likesCount,
    });
  } catch (err) {
    return next(err);
  }
}

/** POST /api/vlogs/:id/comments */
export async function addComment(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid vlog ID." });
    }

    const text = req.body.text?.trim();
    if (!text) {
      return res.status(400).json({ message: "Comment text is required." });
    }

    const vlog = await Vlog.findById(id);
    if (!vlog) {
      return res.status(404).json({ message: "Vlog not found." });
    }

    vlog.comments.push({ author: req.user.id, text });
    await vlog.save();
    await vlog.populate("comments.author", "fullName avatarUrl");

    return res.status(201).json({
      comments: vlog.comments,
    });
  } catch (err) {
    return next(err);
  }
}
