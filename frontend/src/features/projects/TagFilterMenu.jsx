import { useEffect, useState } from "react";
import Fuse from "fuse.js";
import { apiRequest } from "../../services/api";
import Button from "../../components/ui/Button";
import SearchBar from "../../components/ui/SearchBar";

export default function TagFilterMenu({
  isOpen,
  selectedTags,
  onToggleTag,
  onClearTags,
  onClose,
  availableTagsProp,
}) {
  const [tagQuery, setTagQuery] = useState("");
  const [tags, setTags] = useState([]);

  useEffect(() => {
    if (!isOpen) return;

    if (availableTagsProp) {
      const q = tagQuery.trim();
      if (!q) {
        setTags(availableTagsProp);
      } else {
        const fuse = new Fuse(availableTagsProp, {
          threshold: 0.4,
          ignoreLocation: true,
        });
        setTags(fuse.search(q).map((r) => r.item));
      }
      return;
    }

    let cancelled = false;
    async function loadTags() {
      try {
        const qs = tagQuery.trim()
          ? `?q=${encodeURIComponent(tagQuery.trim())}`
          : "";
        const data = await apiRequest(`/vlogs/tags${qs}`);
        if (!cancelled) setTags(data.tags || []);
      } catch {
        if (!cancelled) setTags([]);
      }
    }
    loadTags();
    return () => {
      cancelled = true;
    };
  }, [isOpen, tagQuery, availableTagsProp]);

  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 sm:absolute sm:inset-auto sm:right-0 sm:top-12 sm:z-30 sm:block sm:bg-transparent sm:p-0"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xs rounded-2xl border border-white/25 bg-sky-900 p-4 text-white shadow-xl sm:w-72"
      >
      <div className="mb-3 flex items-center justify-between">
        <span className="text-sm font-semibold">Filter by tags (OR)</span>
        <button
          type="button"
          onClick={onClose}
          className="text-xs text-white/75 hover:text-white"
        >
          Close
        </button>
      </div>

      <SearchBar
        value={tagQuery}
        onChange={(e) => setTagQuery(e.target.value)}
        placeholder="Search tags..."
        className="mb-3 py-1.5 text-sm"
      />

      <div className="max-h-48 space-y-1.5 overflow-y-auto pr-1">
        {tags.length === 0 ? (
          <p className="py-2 text-center text-xs text-white/70">No tags found.</p>
        ) : (
          tags.map((tag) => {
            const checked = selectedTags.includes(tag);
            return (
              <label
                key={tag}
                className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1 text-sm hover:bg-white/10"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onToggleTag(tag)}
                  className="h-4 w-4 rounded accent-amber-400"
                />
                <span className="truncate">{tag}</span>
              </label>
            );
          })
        )}
      </div>

      {selectedTags.length > 0 && (
        <div className="mt-3 border-t border-white/20 pt-3">
          <Button
            label={`Clear filters (${selectedTags.length})`}
            size="small"
            bgColor="dark"
            onClick={onClearTags}
            className="w-full py-1.5 text-xs"
          />
        </div>
      )}
      </div>
    </div>
  );
}
