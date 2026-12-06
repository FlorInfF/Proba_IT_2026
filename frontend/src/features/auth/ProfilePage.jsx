import { useCallback, useEffect, useMemo, useState } from "react";
import cameraIcon from "../../assets/camera_icon.svg";
import filterIcon from "../../assets/filter_icon.svg";
import DecorativeBackground from "../../components/layout/DecorativeBackground";
import Button from "../../components/ui/Button";
import Container from "../../components/ui/Container";
import { apiRequest, resolveMediaUrl } from "../../services/api";
import CreateVlogModal from "../projects/CreateVlogModal";
import EditDeleteVlogModal from "../projects/EditDeleteVlogModal";
import TagFilterMenu from "../projects/TagFilterMenu";
import VlogCard from "../projects/VlogCard";
import WatchVlogModal from "../projects/WatchVlogModal";
import { useAuth } from "./AuthContext";
import EditProfileModal from "./EditProfileModal";

export default function ProfilePage() {
  const { user } = useAuth();
  const [vlogs, setVlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTags, setSelectedTags] = useState([]);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const [createOpen, setCreateOpen] = useState(false);
  const [editProfileOpen, setEditProfileOpen] = useState(false);
  const [editingVlog, setEditingVlog] = useState(null);
  const [watchingId, setWatchingId] = useState(null);

  const fetchMyVlogs = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ author: "me" });
      if (selectedTags.length > 0) params.set("tags", selectedTags.join(","));
      const data = await apiRequest(`/vlogs?${params.toString()}`);
      setVlogs(data.vlogs || []);
    } catch {
      setVlogs([]);
    } finally {
      setLoading(false);
    }
  }, [selectedTags]);

  useEffect(() => {
    fetchMyVlogs();
  }, [fetchMyVlogs]);

  const myAvailableTags = useMemo(() => {
    const set = new Set();
    for (const v of vlogs) {
      for (const t of v.tags || []) set.add(t);
    }
    return [...set].sort((a, b) => a.localeCompare(b));
  }, [vlogs]);

  function handleToggleTag(tag) {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  }

  async function handleToggleLike(targetVlog) {
    try {
      const data = await apiRequest(`/vlogs/${targetVlog._id}/like`, { method: "POST" });
      setVlogs((prev) =>
        prev.map((v) =>
          v._id === targetVlog._id
            ? { ...v, isLiked: data.liked, likesCount: data.likesCount }
            : v
        )
      );
    } catch {
      // Ignore transient errors
    }
  }

  const avatarSrc = resolveMediaUrl(user?.avatarUrl);

  return (
    <div className="relative flex flex-1 items-start justify-center px-4 py-10">
      <DecorativeBackground />

      <Container className="relative z-10 w-full max-w-5xl px-6 py-8 text-white sm:px-10">
        {/* User info header */}
        <div className="flex flex-col items-center gap-6 border-b border-white/30 pb-6 sm:flex-row sm:items-center">
          <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-full bg-neutral-300">
            {avatarSrc ? (
              <img
                src={avatarSrc}
                alt={user?.fullName}
                className="h-full w-full object-cover"
              />
            ) : (
              <img src={cameraIcon} alt="" className="h-8 w-8 opacity-75" />
            )}
          </div>

          <div className="flex flex-1 flex-col items-center text-center sm:items-start sm:text-left">
            <h1 className="text-2xl font-bold sm:text-3xl">{user?.fullName}</h1>
            <p className="mt-1 text-sm text-white/90">
              {user?.email} • {user?.phone}
            </p>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-4 sm:justify-start">
              <span className="text-sm font-medium">
                Subscribers : {user?.subscribersCount ?? 0}
              </span>
              <Button
                label="Edit Profile"
                size="small"
                onClick={() => setEditProfileOpen(true)}
                className="bg-neutral-600/90 px-5 py-1.5 text-sm hover:bg-neutral-600"
              />
            </div>
          </div>
        </div>

        {/* My Vlogs controls */}
        <div className="relative mt-6 flex flex-wrap items-center justify-between gap-4">
          <Button
            label="Create Post"
            size="small"
            onClick={() => setCreateOpen(true)}
            className="bg-neutral-600/90 px-5 py-2 text-sm hover:bg-neutral-600"
          />
          <h2 className="text-xl font-bold">My Vlogs</h2>

          <div className="relative">
            <Button
              label={
                selectedTags.length > 0
                  ? `Filters (${selectedTags.length})`
                  : "Filters"
              }
              icon={filterIcon}
              size="small"
              onClick={() => setFiltersOpen((prev) => !prev)}
              className="bg-neutral-600/90 px-4 py-2 text-sm hover:bg-neutral-600"
            />
            <TagFilterMenu
              isOpen={filtersOpen}
              selectedTags={selectedTags}
              onToggleTag={handleToggleTag}
              onClearTags={() => setSelectedTags([])}
              onClose={() => setFiltersOpen(false)}
              availableTagsProp={selectedTags.length === 0 ? myAvailableTags : undefined}
            />
          </div>
        </div>

        {/* User vlogs grid */}
        {loading ? (
          <div className="mt-8 py-12 text-center text-sm text-white/80">
            Loading your vlogs...
          </div>
        ) : vlogs.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-white/20 bg-white/5 p-8 text-center text-sm text-white/80">
            No vlogs yet. Click &ldquo;Create Post&rdquo; to upload your first vlog!
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {vlogs.map((vlog) => (
              <VlogCard
                key={vlog._id}
                vlog={vlog}
                onWatch={(v) => setWatchingId(v._id)}
                onToggleLike={handleToggleLike}
                onMenuClick={(v) => setEditingVlog(v)}
              />
            ))}
          </div>
        )}
      </Container>

      <CreateVlogModal
        isOpen={createOpen}
        onClose={() => setCreateOpen(false)}
        onCreated={(newVlog) => setVlogs((prev) => [newVlog, ...prev])}
      />

      <EditDeleteVlogModal
        vlog={editingVlog}
        onClose={() => setEditingVlog(null)}
        onSaved={(updated) =>
          setVlogs((prev) => prev.map((v) => (v._id === updated._id ? updated : v)))
        }
        onDeleted={(deletedId) =>
          setVlogs((prev) => prev.filter((v) => v._id !== deletedId))
        }
      />

      <WatchVlogModal
        vlogId={watchingId}
        onClose={() => setWatchingId(null)}
        onVlogUpdated={(updated) =>
          setVlogs((prev) =>
            prev.map((v) => (v._id === updated._id ? { ...v, ...updated } : v))
          )
        }
      />

      <EditProfileModal
        isOpen={editProfileOpen}
        onClose={() => setEditProfileOpen(false)}
      />
    </div>
  );
}
