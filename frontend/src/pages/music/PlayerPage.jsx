import { usePlayer } from "../../context/PlayerContext";

function PlayerPage() {
  const { currentTrack } = usePlayer();

  if (!currentTrack) {
    return (
      <p className="text-sm text-slate-400">
        Choose a track from Home or Albums to start playing.
      </p>
    );
  }

  return (
    <div className="flex flex-col md:flex-row gap-8 items-center">
      <div className="h-64 w-64 rounded-2xl bg-slate-900 flex items-center justify-center text-5xl">
        🎵
      </div>
      <div className="space-y-3">
        <p className="text-xs uppercase text-slate-400">
          Now playing
        </p>
        <h2 className="text-3xl font-bold">
          {currentTrack.title}
        </h2>
        <p className="text-sm text-slate-300">
          {currentTrack.artist}
        </p>
        <p className="text-xs text-slate-500">
          Control playback using the bottom player.
        </p>
      </div>
    </div>
  );
}

export default PlayerPage;

