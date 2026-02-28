import { useNavigate } from "react-router-dom";

function RoleSelectionPage() {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-center h-full">
      <div className="w-full max-w-lg bg-slate-950/80 border border-slate-800 rounded-2xl p-8 shadow-soft">
        <h2 className="text-2xl font-semibold mb-2">
          Choose your role
        </h2>
        <p className="text-sm text-slate-400 mb-6">
          Continue as a music lover or an artist.
        </p>

        <div className="grid sm:grid-cols-2 gap-4">
          <button
            onClick={() =>
              navigate("/register", { state: { role: "user" } })
            }
            className="rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-accent hover:bg-slate-900 p-6 text-left transition"
          >
            <p className="text-lg font-semibold mb-1">
              Listener
            </p>
            <p className="text-xs text-slate-400">
              Discover and enjoy tracks.
            </p>
          </button>
          <button
            onClick={() =>
              navigate("/register", { state: { role: "artist" } })
            }
            className="rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-accent hover:bg-slate-900 p-6 text-left transition"
          >
            <p className="text-lg font-semibold mb-1">
              Artist
            </p>
            <p className="text-xs text-slate-400">
              Upload your music and build your audience.
            </p>
          </button>
        </div>
      </div>
    </div>
  );
}

export default RoleSelectionPage;

