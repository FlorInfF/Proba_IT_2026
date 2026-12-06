import cameraIcon from "../../assets/camera_icon.svg";
import filterIcon from "../../assets/filter_icon.svg";
import DecorativeBackground from "../../components/layout/DecorativeBackground";
import Button from "../../components/ui/Button";
import Container from "../../components/ui/Container";
import { useAuth } from "./AuthContext";

export default function ProfilePage() {
  const { user } = useAuth();

  return (
    <div className="relative flex flex-1 items-start justify-center px-4 py-10">
      <DecorativeBackground />

      <Container className="relative z-10 w-full max-w-4xl px-6 py-8 text-white sm:px-10">
        {/* User info header */}
        <div className="flex flex-col items-center gap-6 border-b border-white/30 pb-6 sm:flex-row sm:items-center">
          <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-neutral-300">
            {user?.avatarUrl ? (
              <img
                src={user.avatarUrl}
                alt={user.fullName}
                className="h-full w-full rounded-full object-cover"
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
                className="bg-neutral-600/90 px-5 py-1.5 text-sm hover:bg-neutral-600"
              />
            </div>
          </div>
        </div>

        {/* My Vlogs controls */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <Button
            label="Create Post"
            size="small"
            className="bg-neutral-600/90 px-5 py-2 text-sm hover:bg-neutral-600"
          />
          <h2 className="text-xl font-bold">My Vlogs</h2>
          <Button
            label="Filters"
            icon={filterIcon}
            size="small"
            className="bg-neutral-600/90 px-4 py-2 text-sm hover:bg-neutral-600"
          />
        </div>

        {/* Phase 2: User vlogs grid/gallery */}
        <div className="mt-8 rounded-2xl border border-white/20 bg-white/5 p-8 text-center text-sm text-white/80">
          No vlogs yet. Video creation and feed features will be added in Phase 2.
        </div>
      </Container>
    </div>
  );
}
