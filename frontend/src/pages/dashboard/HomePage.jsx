import { useEffect, useState } from "react";
import MusicCard from "../../components/common/MusicCard";
import AlbumCard from "../../components/common/AlbumCard";
import Spinner from "../../components/common/Spinner";
import { api } from "../../services/api";
import { useAuth } from "../../context/AuthContext";

const PLACEHOLDER_COVER =
  "https://images.pexels.com/photos/164745/pexels-photo-164745.jpeg";

function mapMusicToTrack(music) {
  return {
    id: music._id,
    title: music.title || "Untitled",
    artist:
      music.artist?.username || music.artist?.email || "Unknown Artist",
    coverUrl: PLACEHOLDER_COVER,
    audioUrl: music.uri,
    duration: 0
  };
}

function HomePage() {
  const { user } = useAuth();
  const isArtist = user?.role === "artist";

  const [musics, setMusics] = useState([]);
  const [albums, setAlbums] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [musicRes, albumRes] = await Promise.all([
          api.get(isArtist ? "/music/my" : "/music"),
          api.get(isArtist ? "/music/my-albums" : "/music/albums")
        ]);
        setMusics(musicRes.data.musics || []);
        setAlbums(albumRes.data.albums || []);
      } catch {
        setMusics([]);
        setAlbums([]);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [isArtist]);

  if (loading) return <Spinner />;

  const tracks = musics.map(mapMusicToTrack);
  const featuredAlbums = albums.map((a) => ({
    id: a._id,
    title: a.title || "Untitled",
    artist:
      a.artist?.username || a.artist?.email || "Unknown Artist",
    coverUrl: PLACEHOLDER_COVER
  }));
  const trendingTracks = tracks.slice(0, 6);
  const recentUploads = tracks.slice().reverse().slice(0, 6);

  return (
    <div className="space-y-8">
      <section>
        <h2 className="text-xl font-semibold mb-3">
          {isArtist ? "My Albums" : "Featured Albums"}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-6 gap-4">
          {featuredAlbums.map((album) => (
            <AlbumCard key={album.id} album={album} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3">
          {isArtist ? "My Tracks" : "Trending Now"}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-6 gap-4">
          {trendingTracks.map((track) => (
            <MusicCard key={track.id} track={track} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3">
          Recently Uploaded
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-6 gap-4">
          {recentUploads.map((track) => (
            <MusicCard key={track.id} track={track} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default HomePage;

