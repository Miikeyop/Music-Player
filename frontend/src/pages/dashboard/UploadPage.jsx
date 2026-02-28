import { useState } from "react";
import { api } from "../../services/api";
import toast from "react-hot-toast";

function UploadPage() {
  const [title, setTitle] = useState("");
  const [audioFile, setAudioFile] = useState(null);
  const [coverFile, setCoverFile] = useState(null);
  const [submittingTrack, setSubmittingTrack] = useState(false);

  const [albumTitle, setAlbumTitle] = useState("");
  const [albumMusicIds, setAlbumMusicIds] = useState("");
  const [submittingAlbum, setSubmittingAlbum] = useState(false);

  const handleUploadTrack = async (e) => {
    e.preventDefault();
    if (!audioFile) {
      toast.error("Please select an audio file");
      return;
    }
    setSubmittingTrack(true);

    try {
      const formData = new FormData();
      formData.append("title", title);
      // Backend expects field name "music" for the audio file
      formData.append("music", audioFile);
      if (coverFile) formData.append("cover", coverFile);

      await api.post("/music/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      toast.success("Track uploaded");
      setTitle("");
      setAudioFile(null);
      setCoverFile(null);
    } catch (err) {
      toast.error(
        err?.response?.data?.message || "Failed to upload track"
      );
    } finally {
      setSubmittingTrack(false);
    }
  };

  const handleCreateAlbum = async (e) => {
    e.preventDefault();
    if (!albumTitle.trim()) {
      toast.error("Album title is required");
      return;
    }
    const ids = albumMusicIds
      .split(",")
      .map((id) => id.trim())
      .filter(Boolean);

    if (ids.length === 0) {
      toast.error("Add at least one music ID");
      return;
    }

    setSubmittingAlbum(true);
    try {
      await api.post("/music/album", {
        title: albumTitle,
        musics: ids
      });
      toast.success("Album created");
      setAlbumTitle("");
      setAlbumMusicIds("");
    } catch (err) {
      toast.error(
        err?.response?.data?.message || "Failed to create album"
      );
    } finally {
      setSubmittingAlbum(false);
    }
  };

  return (
    <div className="max-w-3xl space-y-8">
      <div>
        <h2 className="text-xl font-semibold mb-3">
          Upload Music
        </h2>
        <p className="text-sm text-slate-400 mb-6">
          Upload your track and optionally use its ID later when
          creating albums.
        </p>

        <form
          onSubmit={handleUploadTrack}
          className="space-y-4 bg-slate-950/70 border border-slate-800 rounded-2xl p-6"
        >
          <div>
            <label className="text-xs text-slate-400">Title</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="mt-1 w-full rounded-lg bg-slate-900 border border-slate-800 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent"
            />
          </div>

          <div>
            <label className="text-xs text-slate-400">
              Audio File
            </label>
            <input
              type="file"
              accept="audio/*"
              onChange={(e) => setAudioFile(e.target.files[0])}
              required
              className="mt-1 block w-full text-xs text-slate-300 file:mr-3 file:py-1.5 file:px-3 file:rounded-full file:border-0 file:text-xs file:font-medium file:bg-slate-800 file:text-slate-100 hover:file:bg-slate-700"
            />
          </div>

          <div>
            <label className="text-xs text-slate-400">
              Cover Image (optional)
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setCoverFile(e.target.files[0])}
              className="mt-1 block w-full text-xs text-slate-300 file:mr-3 file:py-1.5 file:px-3 file:rounded-full file:border-0 file:text-xs file:font-medium file:bg-slate-800 file:text-slate-100 hover:file:bg-slate-700"
            />
          </div>

          <button
            type="submit"
            disabled={submittingTrack}
            className="w-full mt-2 rounded-full bg-accent text-black font-semibold py-2.5 text-sm hover:brightness-110 disabled:opacity-60"
          >
            {submittingTrack ? "Uploading..." : "Upload Track"}
          </button>
        </form>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-3">
          Create Album
        </h2>
        <p className="text-sm text-slate-400 mb-6">
          After uploading tracks, paste their music IDs here to group
          them into an album.
        </p>

        <form
          onSubmit={handleCreateAlbum}
          className="space-y-4 bg-slate-950/70 border border-slate-800 rounded-2xl p-6"
        >
          <div>
            <label className="text-xs text-slate-400">
              Album title
            </label>
            <input
              value={albumTitle}
              onChange={(e) => setAlbumTitle(e.target.value)}
              required
              className="mt-1 w-full rounded-lg bg-slate-900 border border-slate-800 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent"
            />
          </div>

          <div>
            <label className="text-xs text-slate-400">
              Music IDs (comma separated)
            </label>
            <textarea
              value={albumMusicIds}
              onChange={(e) => setAlbumMusicIds(e.target.value)}
              rows={3}
              placeholder="e.g. 65df..., 65e0..., 65e1..."
              className="mt-1 w-full rounded-lg bg-slate-900 border border-slate-800 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={submittingAlbum}
            className="w-full mt-2 rounded-full bg-accent text-black font-semibold py-2.5 text-sm hover:brightness-110 disabled:opacity-60"
          >
            {submittingAlbum ? "Creating..." : "Create Album"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default UploadPage;

