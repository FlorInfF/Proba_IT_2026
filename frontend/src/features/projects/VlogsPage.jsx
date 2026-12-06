import Container from "../../components/ui/Container";

export default function VlogsPage() {
  return (
    <div className="flex flex-1 items-center justify-center px-4 py-12">
      <Container className="w-full max-w-2xl text-center text-white">
        <h1 className="text-2xl font-bold">VLOGURI IT</h1>
        <p className="mt-2 text-sm text-white/80">
          Search bar, vlogs feed, leaderboard, likes, and tag filters will be implemented in Phase 2.
        </p>
      </Container>
    </div>
  );
}
