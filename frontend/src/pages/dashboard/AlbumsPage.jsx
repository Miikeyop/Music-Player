import { useEffect, useState } from "react";
import { api } from "../../services/api";
import Spinner from "../../components/common/Spinner";
import AlbumCard from "../../components/common/AlbumCard";

const PLACEHOLDER_COVER =
  "https://images.pexels.com/photos/7130540/pexels-photo-7130540.jpeg";

function AlbumsPage() {
  const [albums, setAlbums] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAlbums = async () => {
      try {
        const res = await api.get("/music/albums");
        setAlbums(res.data.albums || []);
      } catch {
        setAlbums([]);
      } finally {
        setLoading(false);
      }
    };
    fetchAlbums();
  }, []);

  if (loading) return <Spinner />;

  const albumCards = albums.map((item) => ({
    id: item._id,
    title: item.title || "Untitled",
    artist:
      item.artist?.username || item.artist?.email || "Unknown Artist",
    coverUrl: PLACEHOLDER_COVER
  }));

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Albums</h2>
      <p className="text-sm text-slate-400">
        Fetched from `/api/music/albums`.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-6 gap-4 mt-4">
        {albumCards.map((album) => (
          <AlbumCard key={album.id} album={album} />
        ))}
      </div>
    </div>
  );
}

export default AlbumsPage;

