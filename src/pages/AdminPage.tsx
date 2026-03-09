import { useState, useCallback } from "react";
import { Lock, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import RecentFiles from "@/components/RecentFiles";
import CategoriesSection from "@/components/CategoriesSection";
import GoSection from "@/components/GoSection";
import { useFiles } from "@/hooks/useFiles";

const ADMIN_PASSWORD = "dmv2026";

const AdminPage = () => {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const { recentFiles, getFilesByCategory, addFile, deleteFile, deletedFile, undoDelete } = useFiles();

  const handleLogin = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (password === ADMIN_PASSWORD) {
        setAuthenticated(true);
        setError(false);
      } else {
        setError(true);
      }
    },
    [password]
  );

  if (!authenticated) {
    return (
      <div
        className="flex min-h-screen flex-col items-center justify-center px-4"
        style={{
          background: "linear-gradient(160deg, hsl(152 45% 30%), hsl(152 45% 40%), hsl(140 35% 48%))",
        }}
      >
        <div className="w-full max-w-sm rounded-2xl bg-background p-8 shadow-2xl">
          <div className="mb-6 flex flex-col items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
              <Lock className="h-7 w-7 text-primary" />
            </div>
            <h2 className="text-xl font-bold text-foreground">Admin Login</h2>
            <p className="text-xs text-muted-foreground">Enter password to access internal files</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError(false);
              }}
              className="w-full rounded-xl border border-border bg-secondary/30 px-4 py-3 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
            {error && <p className="text-xs text-destructive">Incorrect password. Try again.</p>}
            <button
              type="submit"
              className="w-full rounded-xl bg-primary py-3 text-sm font-bold text-primary-foreground transition-all hover:shadow-lg"
            >
              Login
            </button>
          </form>
          <Link
            to="/"
            className="mt-4 flex items-center justify-center gap-2 text-xs text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-3 w-3" /> Back to Website
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Admin header */}
      <header
        className="py-6 shadow-lg"
        style={{
          background: "linear-gradient(160deg, hsl(152 45% 30%), hsl(152 45% 40%), hsl(140 35% 48%))",
        }}
      >
        <div className="container mx-auto flex items-center justify-between px-4">
          <h1 className="text-xl font-black tracking-wider text-primary-foreground">
            DMV CONSTRUCTION — Internal
          </h1>
          <Link
            to="/"
            className="flex items-center gap-2 rounded-full bg-primary-foreground/10 px-4 py-2 text-xs font-medium text-primary-foreground transition-all hover:bg-primary-foreground/20"
          >
            <ArrowLeft className="h-3 w-3" /> Website
          </Link>
        </div>
      </header>

      <RecentFiles files={recentFiles} />
      <div className="section-divider mx-auto max-w-4xl" />
      <CategoriesSection getFilesByCategory={getFilesByCategory} addFile={addFile} deleteFile={deleteFile} />
      <div className="section-divider mx-auto max-w-4xl" />
      <GoSection getFilesByCategory={getFilesByCategory} addFile={addFile} deleteFile={deleteFile} />
      
      {deletedFile && (
        <div className="fixed bottom-4 right-4 z-50 flex items-center gap-3 rounded-xl bg-destructive px-6 py-4 text-destructive-foreground shadow-lg">
          <span className="text-sm font-medium">File deleted: {deletedFile.name}</span>
          <button onClick={undoDelete} className="rounded-lg bg-destructive-foreground px-4 py-2 text-xs font-bold text-destructive hover:opacity-90">
            UNDO
          </button>
        </div>
      )}
    </div>
  );
};

export default AdminPage;
