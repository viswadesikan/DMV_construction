import { useState, useCallback, useEffect } from "react";
import { Lock, ArrowLeft, Users, Star, FolderOpen, Files, Plus, Trash2, Check, X, Globe, EyeOff } from "lucide-react";
import { Link } from "react-router-dom";
import RecentFiles from "@/components/RecentFiles";
import CategoriesSection from "@/components/CategoriesSection";
import GoSection from "@/components/GoSection";
import { useFiles } from "@/hooks/useFiles";

const API_URL = import.meta.env.VITE_API_URL ?? "";
const ADMIN_PASSWORD = "dmv2026";

interface Client { _id: string; name: string; username: string; phone?: string; projectName?: string; }
interface Review { _id: string; name: string; text: string; rating: number; approved: boolean; createdAt: string; }

const AdminPage = () => {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [activeTab, setActiveTab] = useState<"files" | "clients" | "reviews" | "showcase">("files");

  // Files
  const { files, recentFiles, getFilesByCategory, addFile, deleteFile, deletedFile, undoDelete, togglePublic, assignToClient } = useFiles(true);

  // Clients
  const [clients, setClients] = useState<Client[]>([]);
  const [newClient, setNewClient] = useState({ name: "", username: "", password: "", phone: "", projectName: "" });
  const [clientError, setClientError] = useState("");

  // Reviews
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    if (authenticated) {
      fetchClients();
      fetchReviews();
    }
  }, [authenticated]);

  const fetchClients = async () => {
    const res = await fetch(`${API_URL}/api/clients`);
    setClients(await res.json());
  };

  const fetchReviews = async () => {
    const res = await fetch(`${API_URL}/api/reviews/all`);
    setReviews(await res.json());
  };

  const handleLogin = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) { setAuthenticated(true); setError(false); }
    else setError(true);
  }, [password]);

  const handleCreateClient = async (e: React.FormEvent) => {
    e.preventDefault();
    setClientError("");
    const res = await fetch(`${API_URL}/api/clients`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newClient),
    });
    const data = await res.json();
    if (!res.ok) return setClientError(data.error || "Failed to create client");
    setClients((prev) => [data, ...prev]);
    setNewClient({ name: "", username: "", password: "", phone: "", projectName: "" });
  };

  const handleDeleteClient = async (id: string) => {
    await fetch(`${API_URL}/api/clients/${id}`, { method: "DELETE" });
    setClients((prev) => prev.filter((c) => c._id !== id));
  };

  const handleApproveReview = async (id: string) => {
    await fetch(`${API_URL}/api/reviews/${id}/approve`, { method: "PATCH" });
    setReviews((prev) => prev.map((r) => r._id === id ? { ...r, approved: true } : r));
  };

  const handleDeleteReview = async (id: string) => {
    await fetch(`${API_URL}/api/reviews/${id}`, { method: "DELETE" });
    setReviews((prev) => prev.filter((r) => r._id !== id));
  };

  if (!authenticated) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center px-4"
        style={{ background: "linear-gradient(160deg, hsl(152 45% 30%), hsl(152 45% 40%), hsl(140 35% 48%))" }}>
        <div className="w-full max-w-sm rounded-2xl bg-background p-8 shadow-2xl">
          <div className="mb-6 flex flex-col items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
              <Lock className="h-7 w-7 text-primary" />
            </div>
            <h2 className="text-xl font-bold text-foreground">Admin Login</h2>
            <p className="text-xs text-muted-foreground">Enter password to access internal files</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <input type="password" placeholder="Enter password" value={password}
              onChange={(e) => { setPassword(e.target.value); setError(false); }}
              className="w-full rounded-xl border border-border bg-secondary/30 px-4 py-3 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
            {error && <p className="text-xs text-destructive">Incorrect password. Try again.</p>}
            <button type="submit" className="w-full rounded-xl bg-primary py-3 text-sm font-bold text-primary-foreground transition-all hover:shadow-lg">Login</button>
          </form>
          <Link to="/" className="mt-4 flex items-center justify-center gap-2 text-xs text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-3 w-3" /> Back to Website
          </Link>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: "files", label: "Files", icon: Files },
    { id: "showcase", label: "Showcase", icon: Globe },
    { id: "clients", label: "Clients", icon: Users },
    { id: "reviews", label: "Reviews", icon: Star },
  ] as const;

  return (
    <div className="min-h-screen bg-background">
      <header className="py-6 shadow-lg"
        style={{ background: "linear-gradient(160deg, hsl(152 45% 30%), hsl(152 45% 40%), hsl(140 35% 48%))" }}>
        <div className="container mx-auto flex items-center justify-between px-4">
          <h1 className="text-xl font-black tracking-wider text-primary-foreground">DMV CONSTRUCTION — Admin</h1>
          <Link to="/" className="flex items-center gap-2 rounded-full bg-primary-foreground/10 px-4 py-2 text-xs font-medium text-primary-foreground hover:bg-primary-foreground/20">
            <ArrowLeft className="h-3 w-3" /> Website
          </Link>
        </div>
        {/* Admin Tabs */}
        <div className="container mx-auto px-4 mt-4 flex gap-2 flex-wrap">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 rounded-xl px-5 py-2 text-sm font-semibold transition-all ${activeTab === tab.id ? "bg-primary-foreground text-primary" : "bg-primary-foreground/10 text-primary-foreground hover:bg-primary-foreground/20"}`}>
                <Icon className="h-4 w-4" /> {tab.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* FILES TAB */}
      {activeTab === "files" && (
        <>
          <RecentFiles files={recentFiles} />
          <div className="section-divider mx-auto max-w-4xl" />
          <CategoriesSection getFilesByCategory={getFilesByCategory} addFile={addFile} deleteFile={deleteFile} />
          <div className="section-divider mx-auto max-w-4xl" />
          <GoSection getFilesByCategory={getFilesByCategory} addFile={addFile} deleteFile={deleteFile} />
        </>
      )}

      {/* SHOWCASE TAB - toggle public/private + assign to client */}
      {activeTab === "showcase" && (
        <div className="container mx-auto px-4 py-10">
          <h2 className="mb-2 text-xl font-bold text-foreground">Manage Public Showcase</h2>
          <p className="mb-6 text-sm text-muted-foreground">Toggle files to show/hide on the public website. Assign files to specific clients.</p>
          {files.length === 0 ? (
            <p className="text-center text-muted-foreground py-12">No files uploaded yet.</p>
          ) : (
            <div className="space-y-3">
              {files.map((file) => (
                <div key={file.id} className="premium-card rounded-xl px-5 py-4 flex items-center justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-foreground truncate">{file.name}</p>
                    <p className="text-xs text-muted-foreground capitalize">{file.category}{file.subcategory ? ` › ${file.subcategory}` : ""} · {file.uploadDate}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {/* Assign to client */}
                    <select
                      value={file.clientId || ""}
                      onChange={(e) => assignToClient(file.id, e.target.value || null)}
                      className="rounded-lg border border-border bg-secondary/30 px-2 py-1.5 text-xs text-foreground outline-none focus:border-primary"
                    >
                      <option value="">No Client</option>
                      {clients.map((c) => (
                        <option key={c._id} value={c._id}>{c.name}</option>
                      ))}
                    </select>
                    {/* Toggle public */}
                    <button onClick={() => togglePublic(file.id)}
                      className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${file.isPublic ? "bg-primary/10 text-primary hover:bg-primary/20" : "bg-secondary text-muted-foreground hover:bg-secondary/70"}`}>
                      {file.isPublic ? <><Globe className="h-3.5 w-3.5" /> Public</> : <><EyeOff className="h-3.5 w-3.5" /> Private</>}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* CLIENTS TAB */}
      {activeTab === "clients" && (
        <div className="container mx-auto px-4 py-10">
          <h2 className="mb-6 text-xl font-bold text-foreground">Client Accounts</h2>
          {/* Create client form */}
          <form onSubmit={handleCreateClient} className="premium-card rounded-2xl p-6 mb-8">
            <h3 className="mb-4 font-bold text-foreground flex items-center gap-2"><Plus className="h-4 w-4" /> Create New Client</h3>
            <div className="grid gap-3 md:grid-cols-2">
              <input required placeholder="Client Name" value={newClient.name}
                onChange={(e) => setNewClient({ ...newClient, name: e.target.value })}
                className="rounded-xl border border-border bg-secondary/30 px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
              <input required placeholder="Username" value={newClient.username}
                onChange={(e) => setNewClient({ ...newClient, username: e.target.value })}
                className="rounded-xl border border-border bg-secondary/30 px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
              <input required type="password" placeholder="Password" value={newClient.password}
                onChange={(e) => setNewClient({ ...newClient, password: e.target.value })}
                className="rounded-xl border border-border bg-secondary/30 px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
              <input placeholder="Phone (optional)" value={newClient.phone}
                onChange={(e) => setNewClient({ ...newClient, phone: e.target.value })}
                className="rounded-xl border border-border bg-secondary/30 px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
              <input placeholder="Project Name (optional)" value={newClient.projectName}
                onChange={(e) => setNewClient({ ...newClient, projectName: e.target.value })}
                className="rounded-xl border border-border bg-secondary/30 px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 md:col-span-2" />
            </div>
            {clientError && <p className="mt-2 text-xs text-destructive">{clientError}</p>}
            <button type="submit" className="mt-4 rounded-xl bg-primary px-6 py-2.5 text-sm font-bold text-primary-foreground hover:shadow-lg transition-all">
              Create Client
            </button>
          </form>

          {/* Client list */}
          {clients.length === 0 ? (
            <p className="text-center text-muted-foreground">No clients created yet.</p>
          ) : (
            <div className="space-y-3">
              {clients.map((client) => (
                <div key={client._id} className="premium-card rounded-xl px-5 py-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-bold text-foreground">{client.name}</p>
                    <p className="text-xs text-muted-foreground">@{client.username}{client.phone ? ` · ${client.phone}` : ""}</p>
                    {client.projectName && <p className="text-xs text-primary/70">{client.projectName}</p>}
                  </div>
                  <button onClick={() => handleDeleteClient(client._id)}
                    className="rounded-lg p-2 text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-all">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* REVIEWS TAB */}
      {activeTab === "reviews" && (
        <div className="container mx-auto px-4 py-10">
          <h2 className="mb-6 text-xl font-bold text-foreground">Customer Reviews</h2>
          {reviews.length === 0 ? (
            <p className="text-center text-muted-foreground">No reviews submitted yet.</p>
          ) : (
            <div className="space-y-3">
              {reviews.map((review) => (
                <div key={review._id} className="premium-card rounded-xl px-5 py-4 flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-sm font-bold text-foreground">{review.name}</p>
                      <div className="flex gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className={`h-3.5 w-3.5 ${i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-border"}`} />
                        ))}
                      </div>
                      {review.approved ? (
                        <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">Approved</span>
                      ) : (
                        <span className="rounded-full bg-yellow-100 px-2 py-0.5 text-[10px] font-semibold text-yellow-700">Pending</span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">"{review.text}"</p>
                    <p className="text-[10px] text-muted-foreground/60 mt-1">{review.createdAt?.split("T")[0]}</p>
                  </div>
                  <div className="flex gap-1 shrink-0">
                    {!review.approved && (
                      <button onClick={() => handleApproveReview(review._id)}
                        className="rounded-lg p-2 text-muted-foreground hover:bg-primary/10 hover:text-primary transition-all" title="Approve">
                        <Check className="h-4 w-4" />
                      </button>
                    )}
                    <button onClick={() => handleDeleteReview(review._id)}
                      className="rounded-lg p-2 text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-all" title="Delete">
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {deletedFile && (
        <div className="fixed bottom-4 right-4 z-50 flex items-center gap-3 rounded-xl bg-destructive px-6 py-4 text-destructive-foreground shadow-lg">
          <span className="text-sm font-medium">File deleted: {deletedFile.name}</span>
          <button onClick={undoDelete} className="rounded-lg bg-destructive-foreground px-4 py-2 text-xs font-bold text-destructive hover:opacity-90">UNDO</button>
        </div>
      )}
    </div>
  );
};

export default AdminPage;
