import { Link } from "react-router-dom";

function AlbumCard({ album }) {
  return (
    <Link
      to={`/albums/${album.id}`}
      className="group bg-slate-900/60 hover:bg-slate-800/80 transition rounded-xl p-4 shadow-soft"
    >
      <div className="relative">
        <img
          src={album.coverUrl}
          alt={album.title}
          className="w-full aspect-square object-cover rounded-lg"
        />
      </div>
      <div className="mt-3">
        <h3 className="font-semibold truncate">{album.title}</h3>
        <p className="text-sm text-slate-400 truncate">
          {album.artist}
        </p>
      </div>
    </Link>
  );
}

export default AlbumCard;

