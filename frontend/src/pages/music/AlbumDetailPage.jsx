import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../../services/api";
import Spinner from "../../components/common/Spinner";
import { usePlayer } from "../../context/PlayerContext";

function AlbumDetailPage() {
  const { id } = useParams();
  const [album, setAlbum] = useState(null);
  const [loading, setLoading] = useState(true);
  const { loadTrack } = usePlayer();

  useEffect(() => {
    const fetchAlbum = async () => {
      try {
        const res = await api.get("/music/albums");
        const albums = res.data.albums || [];
        const found = albums.find((a) => a._id === id);
        if (found) {
          setAlbum({
            id: found._id,
            title: found.title || "Untitled album",
            artist:
              found.artist?.username ||
              found.artist?.email ||
              "Unknown Artist",
            tracks: (found.music || []).map((m) => ({
              id: m._id,
              title: m.title || "Untitled",
              artist:
                found.artist?.username ||
                found.artist?.email ||
                "Unknown Artist",
              audioUrl: m.uri,
              duration: 0
            }))
          });
        } else {
          setAlbum(null);
        }
      } catch {
        setAlbum(null);
      } finally {
        setLoading(false);
      }
    };
    fetchAlbum();
  }, [id]);

  if (loading) return <Spinner />;
  if (!album)
    return (
      <p className="text-sm text-slate-400">
        Album not found.
      </p>
    );

  const playAll = () => {
    if (album.tracks?.[0]) {
      loadTrack(album.tracks[0]);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-6">
        <div className="h-40 w-40 rounded-lg bg-slate-900 flex items-center justify-center text-4xl">
          🎵
        </div>
        <div className="space-y-2">
          <p className="text-xs uppercase text-slate-400">
            Album
          </p>
          <h2 className="text-3xl font-bold">
            {album.title}
          </h2>
          <p className="text-sm text-slate-300">
            {album.artist}
          </p>
          <button
            onClick={playAll}
            className="mt-4 px-5 py-2.5 rounded-full bg-accent text-black font-semibold text-sm hover:brightness-110"
          >
            Play all
          </button>
        </div>
      </div>

      <div className="bg-slate-950/70 border border-slate-800 rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="text-xs text-slate-400 bg-slate-900/80">
            <tr>
              <th className="py-2.5 pl-4 text-left w-8">#</th>
              <th className="py-2.5 text-left">Title</th>
            </tr>
          </thead>
          <tbody>
            {album.tracks?.map((track, idx) => (
              <tr
                key={track.id}
                className="hover:bg-slate-900/60 cursor-pointer"
                onClick={() => loadTrack(track)}
              >
                <td className="py-2.5 pl-4 text-slate-400 text-xs">
                  {idx + 1}
                </td>
                <td className="py-2.5">{track.title}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AlbumDetailPage;

