"use client";

import { motion } from "framer-motion";
import { Github, GitBranch, Star, Activity } from "lucide-react";
import {
  useGitHub,
  formatEventType,
  formatRelativeTime,
} from "@/hooks/useGitHub";
import Card from "@/components/shared/Card";

interface GitHubActivityProps {
  username: string;
}

export default function GitHubActivity({ username }: GitHubActivityProps) {
  const { events, loading, error } = useGitHub(username);

  if (loading) {
    return (
      <Card className='p-6'>
        <div className='flex items-center gap-3 mb-4'>
          <Github className='w-5 h-5 text-[#e6edf3]' />
          <span className='font-mono font-bold text-[#e6edf3]'>
            GitHub Activity
          </span>
        </div>
        <div className='space-y-3'>
          {[1, 2, 3].map((i) => (
            <div key={i} className='animate-pulse flex gap-3'>
              <div className='w-2 h-2 mt-2 rounded-full bg-[#21262d]' />
              <div className='flex-1 space-y-2'>
                <div className='h-4 bg-[#21262d] rounded w-3/4' />
                <div className='h-3 bg-[#21262d] rounded w-1/4' />
              </div>
            </div>
          ))}
        </div>
      </Card>
    );
  }

  if (error || events.length === 0) {
    return (
      <Card className='p-6'>
        <div className='flex items-center gap-3 mb-4'>
          <Github className='w-5 h-5 text-[#e6edf3]' />
          <span className='font-mono font-bold text-[#e6edf3]'>
            GitHub Activity
          </span>
        </div>
        <p className='text-sm text-[#8b949e]'>
          {error || "No recent activity"}
        </p>
      </Card>
    );
  }

  return (
    <Card className='p-6' glowColor='green'>
      <div className='flex items-center justify-between mb-4'>
        <div className='flex items-center gap-3'>
          <Github className='w-5 h-5 text-[#e6edf3]' />
          <span className='font-mono font-bold text-[#e6edf3]'>
            GitHub Activity
          </span>
        </div>
        <motion.a
          href={`https://github.com/${username}`}
          target='_blank'
          rel='noopener noreferrer'
          className='text-xs text-[#8b949e] hover:text-[#00ff9f] transition-colors'
          whileHover={{ scale: 1.05 }}
        >
          View Profile →
        </motion.a>
      </div>

      <div className='space-y-3'>
        {events.map((event, index) => (
          <motion.div
            key={event.id}
            className='flex items-start gap-3 p-2 rounded-lg hover:bg-white/5 transition-colors'
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className='mt-1.5'>
              {event.type === "PushEvent" && (
                <GitBranch className='w-4 h-4 text-[#00ff9f]' />
              )}
              {event.type === "WatchEvent" && (
                <Star className='w-4 h-4 text-[#ffb86c]' />
              )}
              {event.type !== "PushEvent" && event.type !== "WatchEvent" && (
                <Activity className='w-4 h-4 text-[#58a6ff]' />
              )}
            </div>
            <div className='flex-1 min-w-0'>
              <p className='text-sm text-[#e6edf3] truncate'>
                <span className='text-[#8b949e]'>
                  {formatEventType(event.type)}
                </span>{" "}
                <span className='font-mono text-[#58a6ff]'>
                  {event.repo.name.split("/")[1]}
                </span>
              </p>
              {event.type === "PushEvent" && event.payload?.commits?.[0] && (
                <p className='text-xs text-[#8b949e] truncate mt-0.5'>
                  &quot;{event.payload.commits[0].message}&quot;
                </p>
              )}
              <p className='text-xs text-[#484f58] mt-0.5'>
                {formatRelativeTime(event.created_at)}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </Card>
  );
}
