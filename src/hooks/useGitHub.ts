"use client";

import { useEffect, useState } from "react";

interface GitHubEvent {
  id: string;
  type: string;
  repo: {
    name: string;
  };
  created_at: string;
  payload?: {
    commits?: Array<{
      message: string;
    }>;
  };
}

interface GitHubData {
  events: GitHubEvent[];
  loading: boolean;
  error: string | null;
}

export function useGitHub(username: string): GitHubData {
  const [data, setData] = useState<GitHubData>({
    events: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    const fetchGitHubData = async () => {
      try {
        const response = await fetch(
          `https://api.github.com/users/${username}/events/public?per_page=10`,
        );

        if (!response.ok) {
          throw new Error("Failed to fetch GitHub data");
        }

        const events: GitHubEvent[] = await response.json();

        setData({
          events: events.slice(0, 5),
          loading: false,
          error: null,
        });
      } catch (error) {
        setData({
          events: [],
          loading: false,
          error: error instanceof Error ? error.message : "Unknown error",
        });
      }
    };

    if (username) {
      fetchGitHubData();
    }
  }, [username]);

  return data;
}

// Helper to format event type into readable text
export function formatEventType(type: string): string {
  const eventTypes: Record<string, string> = {
    PushEvent: "Pushed to",
    CreateEvent: "Created",
    DeleteEvent: "Deleted",
    PullRequestEvent: "PR on",
    IssuesEvent: "Issue on",
    IssueCommentEvent: "Commented on",
    WatchEvent: "Starred",
    ForkEvent: "Forked",
    ReleaseEvent: "Released",
  };
  return eventTypes[type] || type;
}

// Helper to format relative time
export function formatRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  return `${diffDays}d ago`;
}
