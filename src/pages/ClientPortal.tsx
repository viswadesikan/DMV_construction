import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Lock, ArrowLeft, FileText, Eye, Download, X, LogOut, FolderOpen } from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL ?? "";

interface ClientFile {
  _id: string;
  name: string;
  fileUrl?: string;
  fileType?: string;
  createdAt: string;
  category: string;
  subcategory?: string;
}

const ClientPortal = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [client, setClient] = useState<{ clientId: string; name: string; projectName: string; token: string } | null>(null);
  const [files, setFiles] = useState<ClientFile[]>([]);
  const [viewFile, setViewFile] = useState<ClientFile | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("dmv_client");
    if (saved) {
      const parsed = JSON.parse(saved);
      setClient(parsed);
      fetchFiles(parsed.clientId);
    }
  }, []);

  const fetchFiles = async (clientId: string) => {
    const res = await fetch(`${API_URL}/api/files/client/${clientId}`);
    const data = await res.json();
    setFiles(data);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const res = await fetch(`${API_URL}/api/clients/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    const data = await res.json();
    if (!res.ok) return setError(data.error || "Invalid credentials");
    localStorage.setItem("dmv_client", JSON.stringify(data));
    setClient(data);
    fetchFiles(data.clientId);
  };

  const handleLogout = () => {
    localStorage.removeItem("dmv_client");
    setClient(null);
    setFiles([]);
  };

  const handleDownload = (file: ClientFile) => {
    if (!file.fileUrl) return;
    const link = document.createElement("a");
    link.href = file.fileUrl;
    link.download = file.name;
    link.target = "_blank";
    link.click();
  };

  if (!client) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center px-4"
        style={{ background: "linear-gradient(160deg, hsl(152 45% 30%), hsl(152 45% 40%), hsl(140 35% 48%))" }}>
        <div className="w-full max-w-sm rounded-2xl bg-background p-8 shadow-2xl">
          <div className="mb-6 flex flex-col items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
              <Lock className="h-7 w-7 text-primary" />
            </div>
            <h2 className="text-xl font-bold text-foreground">Client Portal</h2>
            <p className="text-xs text-muted-foreground text-center">Login to view your project files</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              required
              placeholder="Username"
              value={username}
              onChange={(e) => { setUsername(e.target.value); setError(""); }}
              className="w-full rounded-xl border border-border bg-secondary/30 px-4 py-3 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
            <input
              required
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(""); }}
              className="w-full rounded-xl border border-border bg-secondary/30 px-4 py-3 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
            {error && <p className="text-xs text-destructive">{error}</p>}
            <button type="submit"
              className="w-full rounded-xl bg-primary py-3 text-sm font-bold text-primary-foreground transition-all hover:shadow-lg">
              Login
            </button>
          </form>
          <Link to="/" className="mt-4 flex items-center justify-center gap-2 text-xs text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-3 w-3" /> Back to Website
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="py-5 shadow-lg"
        style={{ background: "linear-gradient(160deg, hsl(152 45% 30%), hsl(152 45% 40%), hsl(140 35% 48%))" }}>
        <div className="container mx-auto flex items-center justify-between px-4">
          <div>
            <h1 className="text-lg font-black tracking-wider text-primary-foreground">DMV CONSTRUCTION</h1>
            <p className="text-xs text-primary-foreground/70">Welcome, {client.name}</p>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-2 rounded-full bg-primary-foreground/10 px-4 py-2 text-xs font-medium text-primary-foreground hover:bg-primary-foreground/20">
              <ArrowLeft className="h-3 w-3" /> Website
            </Link>
            <button onClick={handleLogout} className="flex items-center gap-2 rounded-full bg-primary-foreground/10 px-4 py-2 text-xs font-medium text-primary-foreground hover:bg-primary-foreground/20">
              <LogOut className="h-3 w-3" /> Logout
            </button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
            <FolderOpen className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-foreground">Your Project Files</h2>
            {client.projectName && <p className="text-sm text-muted-foreground">{client.projectName}</p>}
          </div>
        </div>

        {files.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border p-16 text-center">
            <FileText className="mx-auto mb-3 h-10 w-10 text-muted-foreground/40" />
            <p className="text-muted-foreground">No files assigned to your account yet.</p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {files.map((file) => (
              <div key={file._id} className="premium-card rounded-xl p-5">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="text-sm font-semibold text-foreground truncate">{file.name}</h4>
                    <p className="text-xs text-muted-foreground mt-1">{file.createdAt?.split("T")[0]}</p>
                    <p className="text-xs text-primary/70 capitalize">{file.category}{file.subcategory ? ` › ${file.subcategory}` : ""}</p>
                  </div>
                </div>
                {file.fileUrl && (
                  <div className="flex gap-2 mt-3">
                    <button onClick={() => setViewFile(file)}
                      className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-primary/10 px-3 py-2 text-xs font-medium text-primary hover:bg-primary/20 transition-colors">
                      <Eye className="h-3.5 w-3.5" /> View
                    </button>
                    <button onClick={() => handleDownload(file)}
                      className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-primary/10 px-3 py-2 text-xs font-medium text-primary hover:bg-primary/20 transition-colors">
                      <Download className="h-3.5 w-3.5" /> Download
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {viewFile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4" onClick={() => setViewFile(null)}>
          <div className="relative max-h-[90vh] max-w-4xl w-full bg-background rounded-xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-4 border-b">
              <h3 className="font-bold text-foreground">{viewFile.name}</h3>
              <button onClick={() => setViewFile(null)} className="rounded-lg p-2 hover:bg-secondary">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-4 overflow-auto max-h-[calc(90vh-80px)]">
              {viewFile.fileType?.startsWith("image/") && (
                <img src={viewFile.fileUrl} alt={viewFile.name} className="w-full h-auto" />
              )}
              {viewFile.fileType === "application/pdf" && (
                <iframe src={viewFile.fileUrl} className="w-full h-[70vh]" title={viewFile.name} />
              )}
              {!viewFile.fileType?.startsWith("image/") && viewFile.fileType !== "application/pdf" && (
                <p className="text-center text-muted-foreground">Preview not available. Please download to view.</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClientPortal;
