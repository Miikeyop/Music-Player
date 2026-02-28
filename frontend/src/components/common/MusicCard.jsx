import { usePlayer } from "../../context/PlayerContext";

function MusicCard({ track }) {
  const { loadTrack } = usePlayer();

  return (
    <div
      className="group bg-slate-900/60 hover:bg-slate-800/80 transition rounded-xl p-4 cursor-pointer shadow-soft"
      onClick={() => loadTrack(track)}
    >
      <div className="relative">
        <img
          src={track.coverUrl}
          alt={track.title}
          className="w-full aspect-square object-cover rounded-lg"
        />
        <button className="absolute bottom-3 right-3 h-10 w-10 rounded-full bg-accent text-black flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition">
          ▷
        </button>
      </div>
      <div className="mt-3">
        <h3 className="font-semibold truncate">{track.title}</h3>
        <p className="text-sm text-slate-400 truncate">
          {track.artist}
        </p>
      </div>
    </div>
  );
}

export default MusicCard;

