// src/app/admin/dashboard/page.tsx
"use client";

import { useEffect, useState } from "react";

interface EventItem {
  event: string;
  path: string;
  createdAt: string;
  metadata?: Record<string, unknown>;
}

interface StatsResponse {
  totalEvents: number;
  eventsToday: number;
  printClicks: number;
  printDialogs: number;
  previewRenders: number;
  pdfDownloads: number;
  emailSignups: number;
  recentEvents: EventItem[];
}

interface SubscriberItem {
  email: string;
  source: string;
  locale: string;
  createdAt: string;
}

interface SubscribersResponse {
  total: number;
  subscribers: SubscriberItem[];
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-card border-2 border-line bg-surface p-5">
      <div className="text-xs text-ink-soft uppercase tracking-wide font-semibold mb-1">
        {label}
      </div>
      <div className="font-heading text-3xl font-extrabold text-ink">
        {value}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const [stats, setStats] = useState<StatsResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isNotReady, setIsNotReady] = useState(false);

  const [subscribers, setSubscribers] = useState<SubscribersResponse | null>(
    null,
  );
  const [subscribersUnavailable, setSubscribersUnavailable] = useState(false);
  const [subscribersLoading, setSubscribersLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch("/api/admin/stats");
        if (res.ok) {
          setStats(await res.json());
        } else {
          setIsNotReady(true);
        }
      } catch {
        setIsNotReady(true);
      } finally {
        setIsLoading(false);
      }
    };
    fetchStats();
  }, []);

  useEffect(() => {
    const fetchSubscribers = async () => {
      try {
        const res = await fetch("/api/admin/subscribers?limit=20");
        if (res.ok) {
          setSubscribers(await res.json());
        } else {
          setSubscribersUnavailable(true);
        }
      } catch {
        setSubscribersUnavailable(true);
      } finally {
        setSubscribersLoading(false);
      }
    };
    fetchSubscribers();
  }, []);

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-24 rounded-card bg-lilac animate-pulse" />
        ))}
      </div>
    );
  }

  if (isNotReady || !stats) {
    return (
      <div className="rounded-card border-2 border-line bg-surface p-8 max-w-2xl">
        <h2 className="font-heading text-xl font-bold text-ink mb-2">
          Dashboard is being wired up
        </h2>
        <p className="text-ink-soft">
          The stats endpoint is not yet available. Once it ships, this page will
          show print clicks, preview renders, PDF downloads, email signups, and
          recent activity from your analytics.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Total events"
          value={stats.totalEvents.toLocaleString()}
        />
        <StatCard
          label="Events today"
          value={stats.eventsToday.toLocaleString()}
        />
        <StatCard
          label="Print clicks"
          value={stats.printClicks.toLocaleString()}
        />
        <StatCard
          label="Print dialogs"
          value={stats.printDialogs.toLocaleString()}
        />
        <StatCard
          label="Preview renders"
          value={stats.previewRenders.toLocaleString()}
        />
        <StatCard
          label="PDF downloads"
          value={stats.pdfDownloads.toLocaleString()}
        />
        <StatCard
          label="Email signups"
          value={stats.emailSignups.toLocaleString()}
        />
      </div>

      <div className="rounded-card border-2 border-line bg-surface p-5">
        <h2 className="font-heading text-lg font-bold text-ink mb-4">
          Recent activity
        </h2>
        {stats.recentEvents.length === 0 ? (
          <p className="text-sm text-ink-soft">No events yet.</p>
        ) : (
          <div className="space-y-2">
            {stats.recentEvents.map((e, i) => (
              <div
                key={i}
                className="flex items-center justify-between py-2 border-b border-line last:border-b-0 text-sm gap-4"
              >
                <div className="min-w-0 flex-1">
                  <div className="font-semibold text-ink truncate">
                    {e.event}
                  </div>
                  <div className="text-xs text-ink-soft truncate">
                    {e.path}
                  </div>
                </div>
                <div className="text-xs text-ink-soft shrink-0">
                  {new Date(e.createdAt).toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="rounded-card border-2 border-line bg-surface p-5">
        <h2 className="font-heading text-lg font-bold text-ink mb-4">
          Subscribers
        </h2>
        {subscribersLoading ? (
          <p className="text-sm text-ink-soft">Loading subscribers...</p>
        ) : subscribersUnavailable || !subscribers ? (
          <p className="text-sm text-ink-soft">
            Subscribers list not available yet.
          </p>
        ) : subscribers.total === 0 ? (
          <p className="text-sm text-ink-soft">No subscribers yet.</p>
        ) : (
          <>
            <p className="text-sm text-ink-soft mb-3">
              {subscribers.total.toLocaleString()} total
            </p>
            <div className="space-y-2">
              {subscribers.subscribers.map((s) => (
                <div
                  key={s.email}
                  className="flex items-center justify-between py-2 border-b border-line last:border-b-0 text-sm gap-4"
                >
                  <div className="min-w-0 flex-1 truncate text-ink">
                    {s.email}
                  </div>
                  <div className="text-xs text-ink-soft shrink-0">
                    {new Date(s.createdAt).toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}