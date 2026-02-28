import { Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/layout/Sidebar";
import Navbar from "./components/layout/Navbar";
import PlayerBar from "./components/layout/PlayerBar";
import ProtectedRoute from "./components/common/ProtectedRoute";
import RoleProtectedRoute from "./components/common/RoleProtectedRoute";

import LoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";
import RoleSelectionPage from "./pages/auth/RoleSelectionPage";

import HomePage from "./pages/dashboard/HomePage";
import ExplorePage from "./pages/dashboard/ExplorePage";
import AlbumsPage from "./pages/dashboard/AlbumsPage";
import UploadPage from "./pages/dashboard/UploadPage";
import ProfilePage from "./pages/dashboard/ProfilePage";

import AlbumDetailPage from "./pages/music/AlbumDetailPage";
import PlayerPage from "./pages/music/PlayerPage";

function App() {
  return (
    <div className="h-screen flex flex-col bg-slate-950 text-slate-50">
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 flex flex-col overflow-hidden">
          <Navbar />
          <div className="flex-1 overflow-y-auto scrollbar-thin px-4 pb-32 pt-4">
            <Routes>
              {/* Auth */}
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/select-role" element={<RoleSelectionPage />} />

              {/* Dashboard (protected) */}
              <Route
                path="/"
                element={
                  <ProtectedRoute>
                    <HomePage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/explore"
                element={
                  <ProtectedRoute>
                    <ExplorePage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/albums"
                element={
                  <ProtectedRoute>
                    <AlbumsPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/upload"
                element={
                  <RoleProtectedRoute allowedRoles={["artist"]}>
                    <UploadPage />
                  </RoleProtectedRoute>
                }
              />
              <Route
                path="/profile"
                element={
                  <ProtectedRoute>
                    <ProfilePage />
                  </ProtectedRoute>
                }
              />

              {/* Music pages */}
              <Route
                path="/albums/:id"
                element={
                  <ProtectedRoute>
                    <AlbumDetailPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/player"
                element={
                  <ProtectedRoute>
                    <PlayerPage />
                  </ProtectedRoute>
                }
              />

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </main>
      </div>
      <PlayerBar />
    </div>
  );
}

export default App;

