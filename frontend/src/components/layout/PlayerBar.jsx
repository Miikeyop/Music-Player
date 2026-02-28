import { useEffect } from "react";
import { usePlayer } from "../../context/PlayerContext";

function formatTime(sec = 0) {
  sec = Math.floor(sec || 0);
  const m = Math.floor(sec / 60)
    .toString()
    .padStart(1, "0");
  const s = (sec % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

function PlayerBar() {
  const {
    audioRef,
    currentTrack,
    isPlaying,
    volume,
    progress,
    setVolume,
    togglePlay,
    handleTimeUpdate,
    seekTo
  } = usePlayer();

  useEffect(() => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.play().catch(() => {});
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying, audioRef]);

  if (!currentTrack) {
    return (
      <div className="fixed bottom-0 inset-x-0 h-16 bg-black/70 border-t border-slate-800 flex items-center justify-center text-xs text-slate-500">
        Select a track to start listening
      </div>
    );
  }

  const duration = currentTrack.duration || 0;

  return (
    <div className="fixed bottom-0 inset-x-0 h-24 bg-black/80 backdrop-blur border-t border-slate-800 px-4 flex items-center justify-between gap-6">
      <div className="flex items-center gap-3 min-w-0">
        <img
          src={currentTrack.coverUrl}
          alt={currentTrack.title}
          className="h-14 w-14 rounded-md object-cover"
        />
        <div className="min-w-0">
          <p className="font-semibold truncate">
            {currentTrack.title}
          </p>
          <p className="text-xs text-slate-400 truncate">
            {currentTrack.artist}
          </p>
        </div>
      </div>

      <div className="flex flex-col items-center flex-1 max-w-xl">
        <div className="flex items-center gap-4 mb-1">
          <button
            onClick={togglePlay}
            className="h-9 w-9 rounded-full bg-white text-black flex items-center justify-center text-sm font-semibold hover:scale-105 transition"
          >
            {isPlaying ? "❚❚" : "▶"}
          </button>
        </div>
        <div className="flex items-center gap-2 w-full">
          <span className="text-[11px] text-slate-400 w-8 text-right">
            {formatTime(progress)}
          </span>
          <input
            type="range"
            min={0}
            max={duration || 1}
            value={progress}
            onChange={(e) => seekTo(Number(e.target.value))}
            className="flex-1 accent-accent"
          />
          <span className="text-[11px] text-slate-400 w-8">
            {formatTime(duration)}
          </span>
        </div>
      </div>

      <div className="hidden sm:flex items-center gap-2 w-40">
        <span className="text-xs text-slate-400">🔊</span>
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={volume}
          onChange={(e) => setVolume(Number(e.target.value))}
          className="flex-1 accent-accent"
        />
      </div>

      <audio
        ref={audioRef}
        src={currentTrack.audioUrl}
        onTimeUpdate={handleTimeUpdate}
        onEnded={() => seekTo(0)}
        preload="metadata"
      />
    </div>
  );
}

export default PlayerBar;

