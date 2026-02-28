import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const titleMap = {
    "/": "Home",
    "/explore": "Explore",
    "/albums": "Albums",
    "/upload": "Upload Music",
    "/profile": "Profile"
  };

  const title = titleMap[location.pathname] || "Music Streaming";

  return (
    <header className="flex items-center justify-between px-4 py-3 border-b border-slate-800 bg-black/40 backdrop-blur">
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate(-1)}
          className="hidden sm:inline-flex h-8 w-8 rounded-full bg-slate-900 border border-slate-700 items-center justify-center text-slate-300 hover:bg-slate-800"
        >
          ←
        </button>
        <h1 className="text-lg font-semibold">{title}</h1>
      </div>

      <div className="flex items-center gap-3">
        {user && (
          <div className="hidden sm:flex flex-col text-right text-xs">
            <span className="font-medium">
              {user.username || user.name || "User"}
            </span>
            <span className="capitalize text-slate-400">{user.role}</span>
          </div>
        )}

        <button
          onClick={logout}
          className="px-3 py-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-xs font-medium"
        >
          Logout
        </button>
      </div>
    </header>
  );
}

export default Navbar;

