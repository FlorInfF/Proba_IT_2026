import { useEffect, useState } from "react";
import playIcon from "../../assets/play_icon.svg";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Modal from "../../components/ui/Modal";
import { apiRequest, resolveMediaUrl } from "../../services/api";

export default function EditDeleteVlogModal({ vlog, onClose, onSaved, onDeleted }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("");
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (vlog) {
      setTitle(vlog.title || "");
      setDescription(vlog.description || "");
      setTags((vlog.tags || []).join(", "));
      setError("");
    }
  }, [vlog]);

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const data = await apiRequest(`/vlogs/${vlog._id}`, {
        method: "PATCH",
        body: JSON.stringify({ title, description, tags }),
      });
      onSaved?.(data.vlog);
      onClose();
    } catch (err) {
      setError(err.message || "Failed to update vlog.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    setDeleting(true);
    setError("");
    try {
      await apiRequest(`/vlogs/${vlog._id}`, { method: "DELETE" });
      onDeleted?.(vlog._id);
      onClose();
    } catch (err) {
      setError(err.message || "Failed to delete vlog.");
    } finally {
      setDeleting(false);
    }
  }

  const thumbSrc = resolveMediaUrl(vlog?.thumbnailUrl);

  return (
    <Modal isOpen={Boolean(vlog)} onClose={onClose} maxWidth="max-w-3xl">
      <form onSubmit={handleSave} className="grid grid-cols-1 gap-8 pt-2 md:grid-cols-2">
        {/* Left: Preview */}
        <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-2xl bg-blue-600/60 shadow-inner">
          {thumbSrc ? (
            <img src={thumbSrc} alt={vlog?.title} className="h-full w-full object-cover" />
          ) : null}
          <div className="absolute inset-0 flex items-center justify-center bg-black/15">
            <img src={playIcon} alt="" className="h-10 w-10 opacity-90" />
          </div>
        </div>

        {/* Right: Edit fields + Actions */}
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
              placeholder="Tags (comma-separated):"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button
              type="submit"
              bgColor="default"
              size="small"
              label={saving ? "Saving..." : "Save changes"}
              disabled={saving || deleting}
              className="px-6 py-2 text-sm font-semibold"
            />
            <Button
              type="button"
              bgColor="dark"
              size="small"
              label={deleting ? "Deleting..." : "Delete video"}
              disabled={saving || deleting}
              onClick={handleDelete}
              className="px-6 py-2 text-sm font-semibold hover:bg-red-700"
            />
          </div>
        </div>
      </form>
    </Modal>
  );
}
