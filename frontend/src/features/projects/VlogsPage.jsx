import { useCallback, useEffect, useState } from "react";
import filterIcon from "../../assets/filter_icon.svg";
import smartphoneUrl from "../../assets/smartphone.svg";
import Button from "../../components/ui/Button";
import Container from "../../components/ui/Container";
import SearchBar from "../../components/ui/SearchBar";
import { apiRequest } from "../../services/api";
import { useAuth } from "../auth/AuthContext";
import TagFilterMenu from "./TagFilterMenu";
import VlogCard from "./VlogCard";
import WatchVlogModal from "./WatchVlogModal";

export default function VlogsPage() {
  const { isAuthenticated } = useAuth();
  const [search, setSearch] = useState("");
  const [selectedTags, setSelectedTags] = useState([]);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const [vlogs, setVlogs] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [watchingId, setWatchingId] = useState(null);

  const fetchFeedAndLeaderboard = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams();
      if (search.trim()) params.set("search", search.trim());
      if (selectedTags.length > 0) params.set("tags", selectedTags.join(","));

      const qs = params.toString() ? `?${params.toString()}` : "";
      const [feedData, lbData] = await Promise.all([
        apiRequest(`/vlogs${qs}`),
        apiRequest("/vlogs/leaderboard"),
      ]);
      setVlogs(feedData.vlogs || []);
      setLeaderboard(lbData.vlogs || []);
    } catch (err) {
      setError(err.message || "Failed to load vlogs.");
    } finally {
      setLoading(false);
    }
  }, [search, selectedTags]);

  useEffect(() => {
    const timer = setTimeout(fetchFeedAndLeaderboard, 200);
    return () => clearTimeout(timer);
  }, [fetchFeedAndLeaderboard]);

  function handleToggleTag(tag) {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  }

  async function handleToggleLike(targetVlog) {
    if (!isAuthenticated) {
      setError("Please log in to like vlogs.");
      return;
    }

    try {
      const data = await apiRequest(`/vlogs/${targetVlog._id}/like`, {
        method: "POST",
      });
      const patch = (list) =>
        list.map((v) =>
          v._id === targetVlog._id
            ? { ...v, isLiked: data.liked, likesCount: data.likesCount }
            : v
        );
      setVlogs(patch);
      // Refresh leaderboard ordering after like change
      const lbData = await apiRequest("/vlogs/leaderboard");
      setLeaderboard(lbData.vlogs || []);
    } catch (err) {
      setError(err.message || "Failed to toggle like.");
    }
  }

  function handleVlogUpdated(updated) {
    setVlogs((prev) => prev.map((v) => (v._id === updated._id ? { ...v, ...updated } : v)));
    setLeaderboard((prev) =>
      prev.map((v) => (v._id === updated._id ? { ...v, ...updated } : v))
    );
  }

  return (
    <div className="relative flex flex-1 flex-col items-center px-4 py-8">
      <img
        src={smartphoneUrl}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-6 hidden w-72 opacity-90 lg:block"
      />

      {/* Centered Search Bar */}
      <div className="relative z-10 mb-8 w-full max-w-md">
        <SearchBar
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search"
        />
      </div>

      {error && (
        <div className="relative z-10 mb-4 rounded-lg bg-red-600/90 px-4 py-2 text-sm text-white">
          {error}
        </div>
      )}

      {/* Feed + Leaderboard Grid */}
      <div className="relative z-10 grid w-full max-w-6xl grid-cols-1 items-start gap-6 lg:grid-cols-3">
        {/* Left: VLOGURI IT */}
        <Container className="p-6 text-white sm:p-8 lg:col-span-2">
          <div className="relative mb-6 flex flex-wrap items-center justify-between gap-4">
            <h1 className="text-2xl font-extrabold tracking-wide">VLOGURI IT</h1>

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
                className="bg-neutral-600/90 px-4 py-1.5 text-sm hover:bg-neutral-600"
              />
              <TagFilterMenu
                isOpen={filtersOpen}
                selectedTags={selectedTags}
                onToggleTag={handleToggleTag}
                onClearTags={() => setSelectedTags([])}
                onClose={() => setFiltersOpen(false)}
              />
            </div>
          </div>

          {loading ? (
            <div className="py-12 text-center text-sm text-white/80">Loading vlogs...</div>
          ) : vlogs.length === 0 ? (
            <div className="rounded-2xl border border-white/20 bg-white/5 p-8 text-center text-sm text-white/80">
              No vlogs match your search or filters yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {vlogs.map((vlog) => (
                <VlogCard
                  key={vlog._id}
                  vlog={vlog}
                  onWatch={(v) => setWatchingId(v._id)}
                  onToggleLike={handleToggleLike}
                />
              ))}
            </div>
          )}
        </Container>

        {/* Right: MOST LIKED Leaderboard */}
        <Container bgColor="sea" className="p-6 text-white sm:p-8">
          <h2 className="mb-6 text-center text-xl font-extrabold tracking-wide">
            MOST LIKED
          </h2>

          {leaderboard.length === 0 ? (
            <p className="text-center text-xs text-white/75">No ranked vlogs yet.</p>
          ) : (
            <div className="flex flex-col gap-6">
              {leaderboard.map((vlog) => (
                <VlogCard
                  key={vlog._id}
                  vlog={vlog}
                  compact
                  onWatch={(v) => setWatchingId(v._id)}
                  onToggleLike={handleToggleLike}
                />
              ))}
            </div>
          )}
        </Container>
      </div>

      <WatchVlogModal
        vlogId={watchingId}
        onClose={() => setWatchingId(null)}
        onVlogUpdated={handleVlogUpdated}
      />
    </div>
  );
}
