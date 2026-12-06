import { useState } from "react";
import clipIcon from "../../assets/clip_icon.svg";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Modal from "../../components/ui/Modal";
import { apiRequest } from "../../services/api";

export default function CreateVlogModal({ isOpen, onClose, onCreated }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("");
  const [videoFile, setVideoFile] = useState(null);
  const [thumbnailFile, setThumbnailFile] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  function resetForm() {
    setTitle("");
    setDescription("");
    setTags("");
    setVideoFile(null);
    setThumbnailFile(null);
    setError("");
  }

  function handleDrop(e) {
    e.preventDefault();
    setDragging(false);
    const files = Array.from(e.dataTransfer.files || []);
    for (const file of files) {
      if (file.type.startsWith("video/")) setVideoFile(file);
      else if (file.type.startsWith("image/")) setThumbnailFile(file);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      formData.append("tags", tags);
      if (videoFile) formData.append("video", videoFile);
      if (thumbnailFile) formData.append("thumbnail", thumbnailFile);

      const data = await apiRequest("/vlogs", {
        method: "POST",
        body: formData,
      });

      resetForm();
      onCreated?.(data.vlog);
      onClose();
    } catch (err) {
      setError(err.message || "Failed to post vlog.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="max-w-3xl">
      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-8 pt-2 md:grid-cols-2">
        {/* Left: Video & Thumbnail upload dropzone */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          className={`flex min-h-[240px] flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed p-6 text-center transition-colors ${
            dragging ? "border-white bg-blue-500/40" : "border-white/35 bg-blue-600/50"
          }`}
        >
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/60 px-4 py-2 text-sm font-medium hover:bg-white/10">
            <img src={clipIcon} alt="" className="h-4 w-4" />
            <span>{videoFile ? videoFile.name : "Upload video"}</span>
            <input
              type="file"
              accept="video/*"
              onChange={(e) => setVideoFile(e.target.files?.[0] || null)}
              className="hidden"
            />
          </label>

          <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/40 px-4 py-1.5 text-xs text-white/90 hover:bg-white/10">
            <span>
              {thumbnailFile ? thumbnailFile.name : "Upload placeholder image"}
            </span>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setThumbnailFile(e.target.files?.[0] || null)}
              className="hidden"
            />
          </label>

          <p className="text-xs text-white/70">Or drag &amp; drop video/image here</p>
        </div>

        {/* Right: Metadata inputs */}
        <div className="flex flex-col justify-between gap-5">
          <div className="flex flex-col gap-5">
            {error && (
              <div className="rounded-lg bg-red-500/25 px-3 py-2 text-xs text-red-100">
                {error}
              </div>
            )}

            <Input
              title="title"
              placeholder="Video name:"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            <Input
              title="description"
              placeholder="Description:"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />

            <Input
              title="tags"
              placeholder="Tags (comma-separated, e.g. IT, Workshop):"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
            />
          </div>

          <div className="flex justify-center pt-2">
            <Button
              type="submit"
              bgColor="dark"
              size="small"
              label={submitting ? "Posting..." : "Post vlog"}
              disabled={submitting}
              className="px-10 py-2.5 text-base font-semibold"
            />
          </div>
        </div>
      </form>
    </Modal>
  );
}
