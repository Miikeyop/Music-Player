import { NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const linkClasses =
  "flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium transition hover:bg-slate-800/80";
const activeClasses = "bg-slate-800 text-accent";

function Sidebar() {
  const { user } = useAuth();

  return (
    <aside className="hidden md:flex md:w-64 flex-col bg-black/60 border-r border-slate-800 p-4 space-y-6">
      <div className="flex items-center gap-2">
        <div className="h-9 w-9 rounded-full bg-accent flex items-center justify-center text-black font-bold">
          ♪
        </div>
        <div>
          <p className="font-semibold leading-tight">Streamify</p>
          <p className="text-xs text-slate-400">Music Player</p>
        </div>
      </div>

      <nav className="space-y-2">
        <SidebarLink to="/" label="Home" />
        <SidebarLink to="/explore" label="Explore" />
        <SidebarLink to="/albums" label="Albums" />
        {user?.role === "artist" && (
          <SidebarLink to="/upload" label="Upload Music" />
        )}
        <SidebarLink to="/profile" label="Profile" />
      </nav>

      <div className="mt-auto text-xs text-slate-500">
        <p className="font-medium text-slate-300">Logged in as:</p>
        {user ? (
          <>
            <p>{user.username || user.name || "User"}</p>
            <p className="capitalize">{user.role}</p>
          </>
        ) : (
          <p>Guest</p>
        )}
      </div>
    </aside>
  );
}

function SidebarLink({ to, label }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `${linkClasses} ${isActive ? activeClasses : "text-slate-300"}`
      }
    >
      <span>{label}</span>
    </NavLink>
  );
}

export default Sidebar;

