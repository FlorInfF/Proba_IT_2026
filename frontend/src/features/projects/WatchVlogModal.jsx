import { useEffect, useState } from "react";
import playIcon from "../../assets/play_icon.svg";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Modal from "../../components/ui/Modal";
import { apiRequest, resolveMediaUrl } from "../../services/api";
import { useAuth } from "../auth/AuthContext";

export default function WatchVlogModal({ vlogId, onClose, onVlogUpdated }) {
  const { isAuthenticated } = useAuth();
  const [vlog, setVlog] = useState(null);
  const [loading, setLoading] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [submittingComment, setSubmittingComment] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!vlogId) {
      setVlog(null);
      return;
    }

    let cancelled = false;
    async function loadVlog() {
      setLoading(true);
      setError("");
      try {
        const data = await apiRequest(`/vlogs/${vlogId}`);
        if (!cancelled) {
          setVlog(data.vlog);
          onVlogUpdated?.(data.vlog);
        }
      } catch (err) {
        if (!cancelled) setError(err.message || "Failed to load vlog.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadVlog();
    return () => {
      cancelled = true;
    };
  }, [vlogId]);

  async function handleLike() {
    if (!isAuthenticated) {
      setError("Please log in to like vlogs.");
      return;
    }
    try {
      const data = await apiRequest(`/vlogs/${vlog._id}/like`, { method: "POST" });
      const updated = { ...vlog, isLiked: data.liked, likesCount: data.likesCount };
      setVlog(updated);
      onVlogUpdated?.(updated);
    } catch (err) {
      setError(err.message || "Failed to toggle like.");
    }
  }

  async function handleCommentSubmit(e) {
    e.preventDefault();
    if (!isAuthenticated) {
      setError("Please log in to post a comment.");
      return;
    }
    if (!commentText.trim()) return;

    setSubmittingComment(true);
    setError("");
    try {
      const data = await apiRequest(`/vlogs/${vlog._id}/comments`, {
        method: "POST",
        body: JSON.stringify({ text: commentText }),
      });
      setVlog((prev) => ({ ...prev, comments: data.comments }));
      setCommentText("");
    } catch (err) {
      setError(err.message || "Failed to post comment.");
    } finally {
      setSubmittingComment(false);
    }
  }

  const videoSrc = resolveMediaUrl(vlog?.videoUrl);
  const thumbSrc = resolveMediaUrl(vlog?.thumbnailUrl);

  return (
    <Modal isOpen={Boolean(vlogId)} onClose={onClose} maxWidth="max-w-4xl">
      {loading ? (
        <div className="py-16 text-center text-white/80">Loading vlog...</div>
      ) : !vlog ? (
        <div className="py-12 text-center text-red-200">{error || "Vlog unavailable."}</div>
      ) : (
        <div className="flex flex-col gap-5 pt-2">
          {/* Video player / Thumbnail */}
          <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black/40">
            {videoSrc ? (
              <video
                src={videoSrc}
                poster={thumbSrc || undefined}
                controls
                className="h-full w-full object-contain"
              />
            ) : thumbSrc ? (
              <img
                src={thumbSrc}
                alt={vlog.title}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-white/75">
                <img src={playIcon} alt="" className="h-12 w-12 opacity-80" />
                <span className="text-xs">No video uploaded for this vlog yet.</span>
              </div>
            )}
          </div>

          {/* Title + Like */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl font-bold uppercase tracking-wide">{vlog.title}</h2>
            <button
              type="button"
              onClick={handleLike}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-lg font-bold transition-colors ${
                vlog.isLiked
                  ? "bg-amber-400 text-zinc-900 shadow"
                  : "bg-white/15 text-white hover:bg-white/25"
              }`}
            >
              <span>{vlog.isLiked ? "▲" : "△"}</span>
              <span>{vlog.likesCount ?? 0}</span>
            </button>
          </div>

          {/* Meta & Tags */}
          <div className="flex flex-wrap items-center gap-3 text-xs text-white/85">
            <span>{vlog.views ?? 0} views</span>
            <span>•</span>
            <span>{new Date(vlog.createdAt).toLocaleDateString()}</span>
            {vlog.author?.fullName && (
              <>
                <span>•</span>
                <span>By {vlog.author.fullName}</span>
              </>
            )}
            {vlog.tags?.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <span>Tags:</span>
                {vlog.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-neutral-700/90 px-2.5 py-0.5 text-[11px] font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          <p className="whitespace-pre-line text-sm text-white/95">{vlog.description}</p>

          {error && (
            <div className="rounded-lg bg-red-500/25 px-3 py-2 text-xs text-red-100">
              {error}
            </div>
          )}

          {/* Comments */}
          <div className="border-t border-white/20 pt-4">
            <h3 className="mb-3 text-sm font-semibold">
              {vlog.comments?.length ?? 0} Comments
            </h3>

            <form onSubmit={handleCommentSubmit} className="mb-4 flex items-end gap-3">
              <Input
                title="comment"
                placeholder="Leave a comment..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
              />
              <Button
                type="submit"
                label={submittingComment ? "..." : "Send"}
                bgColor="dark"
                size="small"
                disabled={submittingComment}
                className="px-4 py-1.5 text-sm"
              />
            </form>

            <div className="max-h-44 space-y-2 overflow-y-auto pr-1">
              {vlog.comments?.map((c, idx) => (
                <div key={c._id || idx} className="rounded-lg bg-white/10 px-3 py-2 text-xs">
                  <span className="font-semibold text-sky-200">
                    {c.author?.fullName || "User"}:
                  </span>{" "}
                  <span className="text-white/90">{c.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}
