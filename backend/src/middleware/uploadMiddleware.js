import fs from "fs";
import path from "path";
import multer from "multer";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const UPLOADS_DIR = path.resolve(__dirname, "../../uploads");

fs.mkdirSync(UPLOADS_DIR, { recursive: true });

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, UPLOADS_DIR);
  },
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `${file.fieldname}-${unique}${ext}`);
  },
});

function fileFilter(_req, file, cb) {
  if (file.fieldname === "video" && file.mimetype.startsWith("video/")) {
    return cb(null, true);
  }
  if (
    (file.fieldname === "thumbnail" || file.fieldname === "avatar") &&
    file.mimetype.startsWith("image/")
  ) {
    return cb(null, true);
  }
  const err = new Error(`Unsupported file type for ${file.fieldname}.`);
  err.status = 400;
  return cb(err);
}

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 100 * 1024 * 1024 },
});

export const uploadVlogMedia = upload.fields([
  { name: "video", maxCount: 1 },
  { name: "thumbnail", maxCount: 1 },
]);

export const uploadAvatar = upload.single("avatar");
