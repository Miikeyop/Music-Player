import { useEffect, useState } from "react";
import { api } from "../../services/api";
import Spinner from "../../components/common/Spinner";
import MusicCard from "../../components/common/MusicCard";

const PLACEHOLDER_COVER =
  "https://images.pexels.com/photos/164716/pexels-photo-164716.jpeg";

function ExplorePage() {
  const [musics, setMusics] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMusic = async () => {
      try {
        const res = await api.get("/music");
        setMusics(res.data.musics || []);
      } catch {
        setMusics([]);
      } finally {
        setLoading(false);
      }
    };
    fetchMusic();
  }, []);

  if (loading) return <Spinner />;

  const tracks = musics.map((music) => ({
    id: music._id,
    title: music.title || "Untitled",
    artist:
      music.artist?.username || music.artist?.email || "Unknown Artist",
    coverUrl: PLACEHOLDER_COVER,
    audioUrl: music.uri,
    duration: 0
  }));

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Explore Music</h2>
      <p className="text-sm text-slate-400">
        Discover tracks fetched from `/api/music`.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-6 gap-4 mt-4">
        {tracks.map((track) => (
          <MusicCard key={track.id} track={track} />
        ))}
      </div>
    </div>
  );
}

export default ExplorePage;

