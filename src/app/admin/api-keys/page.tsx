// src/app/admin/api-keys/page.tsx
"use client";


import { useEffect, useState } from "react";

interface ApiKeyRecord {
  _id: string;
  label: string;
  prefix: string;
  scopes: string[];
  createdBy: string;
  notes: string;
  usageCount: number;
  lastUsedAt: string | null;
  revokedAt: string | null;
  createdAt: string;
}

const SCOPES = [
  { value: "blog.write", label: "Write blog posts" },
  { value: "blog.read", label: "Read blog posts" },
  { value: "stats.read", label: "Read dashboard stats" },
  { value: "apikeys.write", label: "Create API keys" },
] as const;

export default function ApiKeysPage() {
  const [keys, setKeys] = useState<ApiKeyRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [showNewForm, setShowNewForm] = useState(false);
  const [label, setLabel] = useState("");
  const [scopes, setScopes] = useState<string[]>([]);
  const [isCreating, setIsCreating] = useState(false);
  const [createdRaw, setCreatedRaw] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const fetchKeys = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/admin/api-keys");
      if (res.ok) {
        setKeys(await res.json());
      } else {
        setError("Failed to load API keys");
      }
    } catch {
      setError("Failed to load API keys");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchKeys();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!label.trim()) {
      setError("Label is required");
      return;
    }
    setIsCreating(true);
    setError("");
    try {
      const res = await fetch("/api/admin/api-keys", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ label: label.trim(), scopes }),
      });
      const data = await res.json();
      if (res.ok) {
        setCreatedRaw(data.raw);
        setLabel("");
        setScopes([]);
        setShowNewForm(false);
        await fetchKeys();
      } else {
        setError(data.error || "Failed to create key");
      }
    } catch {
      setError("Failed to create key");
    } finally {
      setIsCreating(false);
    }
  };

  const handleRevoke = async (id: string, revoke: boolean) => {
    try {
      const res = await fetch("/api/admin/api-keys", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, revoke }),
      });
      if (res.ok) {
        await fetchKeys();
      }
    } catch {
      setError("Failed to update key");
    }
  };

  const handleCopy = async () => {
    if (!createdRaw) return;
    try {
      await navigator.clipboard.writeText(createdRaw);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard API unavailable; user can select manually
    }
  };

  const toggleScope = (value: string) => {
    setScopes((prev) =>
      prev.includes(value) ? prev.filter((s) => s !== value) : [...prev, value],
    );
  };

  return (
    <div className="space-y-6">
      {createdRaw && (
        <div className="rounded-card border-2 border-rose bg-paper p-5">
          <h2 className="font-heading text-lg font-bold text-rose mb-2">
            Copy this key now
          </h2>
          <p className="text-sm text-ink-soft mb-3">
            This is the only time the full key will be shown. Store it securely.
            If you lose it, create a new one.
          </p>
          <div className="flex items-center gap-2 mb-3">
            <code className="flex-1 rounded-lg border-2 border-line bg-surface px-3 py-2 text-sm font-mono text-ink break-all">
              {createdRaw}
            </code>
            <button
              type="button"
              onClick={handleCopy}
              className="rounded-pill bg-violet text-white font-bold px-4 py-2 text-sm hover:bg-violet-hover transition-colors shrink-0"
            >
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
          <button
            type="button"
            onClick={() => setCreatedRaw(null)}
            className="text-sm text-ink-soft hover:text-ink"
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-heading text-xl font-bold text-ink">API Keys</h2>
          <p className="text-sm text-ink-soft">
            Manage keys for external integrations.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowNewForm(!showNewForm)}
          className="rounded-pill bg-violet text-white font-bold px-4 py-2 text-sm hover:bg-violet-hover transition-colors"
        >
          {showNewForm ? "Cancel" : "New key"}
        </button>
      </div>

      {error && (
        <div className="rounded-card border-2 border-destructive/30 bg-destructive/10 px-4 py-3">
          <p className="text-sm text-destructive font-semibold">{error}</p>
        </div>
      )}

      {showNewForm && (
        <form
          onSubmit={handleCreate}
          className="rounded-card border-2 border-line bg-surface p-5 space-y-4"
        >
          <div>
            <label
              htmlFor="key-label"
              className="block text-xs font-bold text-ink mb-1"
            >
              Label
            </label>
            <input
              id="key-label"
              type="text"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              placeholder="e.g. SEO Bridge"
              className="w-full rounded-lg border-2 border-line px-3 py-2 text-sm text-ink focus:outline-none focus:border-violet"
              maxLength={100}
            />
          </div>

          <div>
            <div className="text-xs font-bold text-ink mb-2">Scopes</div>
            <div className="space-y-2">
              {SCOPES.map((s) => (
                <label
                  key={s.value}
                  className="flex items-center gap-2 text-sm text-ink-soft cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={scopes.includes(s.value)}
                    onChange={() => toggleScope(s.value)}
                  />
                  <span>{s.label}</span>
                  <span className="text-xs text-ink-soft/60 font-mono">
                    ({s.value})
                  </span>
                </label>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={isCreating}
            className="rounded-pill bg-violet text-white font-bold px-4 py-2 text-sm hover:bg-violet-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isCreating ? "Creating..." : "Create key"}
          </button>
        </form>
      )}

      <div className="rounded-card border-2 border-line bg-surface overflow-hidden">
        {isLoading ? (
          <div className="p-8 text-center text-ink-soft">Loading...</div>
        ) : keys.length === 0 ? (
          <div className="p-8 text-center text-ink-soft">
            No API keys yet. Create one to allow external tools to access the
            admin API.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-lilac border-b-2 border-line">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold text-ink">
                    Label
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-ink">
                    Prefix
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-ink">
                    Scopes
                  </th>
                  <th className="text-right px-4 py-3 font-semibold text-ink">
                    Used
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-ink">
                    Last used
                  </th>
                  <th className="text-right px-4 py-3 font-semibold text-ink"></th>
                </tr>
              </thead>
              <tbody>
                {keys.map((k) => (
                  <tr
                    key={k._id}
                    className="border-b border-line last:border-b-0"
                  >
                    <td className="px-4 py-3">
                      <div className="font-semibold text-ink">{k.label}</div>
                      {k.revokedAt && (
                        <div className="text-xs text-destructive font-semibold">
                          Revoked
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-ink-soft">
                      {k.prefix}...
                    </td>
                    <td className="px-4 py-3 text-xs text-ink-soft">
                      {k.scopes.length === 0 ? "None" : k.scopes.join(", ")}
                    </td>
                    <td className="px-4 py-3 text-right text-ink">
                      {k.usageCount}
                    </td>
                    <td className="px-4 py-3 text-xs text-ink-soft">
                      {k.lastUsedAt
                        ? new Date(k.lastUsedAt).toLocaleDateString()
                        : "Never"}
                    </td>
                    <td className="px-4 py-3 text-right">
                      {k.revokedAt ? (
                        <button
                          type="button"
                          onClick={() => handleRevoke(k._id, false)}
                          className="text-xs font-semibold text-ink-soft hover:text-ink"
                        >
                          Restore
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleRevoke(k._id, true)}
                          className="text-xs font-semibold text-destructive hover:underline"
                        >
                          Revoke
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}