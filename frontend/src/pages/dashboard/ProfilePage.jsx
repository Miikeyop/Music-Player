import { useAuth } from "../../context/AuthContext";

function ProfilePage() {
  const { user } = useAuth();

  if (!user) return null;

  const displayName = user.username || user.name || "User";

  return (
    <div className="max-w-xl space-y-6">
      <div>
        <h2 className="text-xl font-semibold mb-1">Profile</h2>
        <p className="text-sm text-slate-400">
          Manage your account details.
        </p>
      </div>

      <div className="bg-slate-950/70 border border-slate-800 rounded-2xl p-6 flex items-center gap-4">
        <div className="h-14 w-14 rounded-full bg-accent text-black flex items-center justify-center text-xl font-bold">
          {displayName[0]?.toUpperCase() || "U"}
        </div>
        <div>
          <p className="font-semibold">{displayName}</p>
          <p className="text-sm text-slate-400">
            {user.email}
          </p>
          <p className="text-xs text-slate-400 capitalize mt-1">
            {user.role}
          </p>
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;

