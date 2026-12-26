"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight, GitFork, Star } from "lucide-react";
import { BrandIcon } from "@/components/BrandIcons";

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
  fork: boolean;
  archived: boolean;
}

const GITHUB_USER = "abubakar0320";

function formatUpdated(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function GitHubProjectsSection() {
  const [repos, setRepos] = useState<GitHubRepo[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(
      `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&direction=desc&per_page=100`,
      { headers: { Accept: "application/vnd.github+json" } }
    )
      .then((res) => {
        if (!res.ok) throw new Error(`GitHub API ${res.status}`);
        return res.json() as Promise<GitHubRepo[]>;
      })
      .then((data) => {
        if (cancelled) return;
        const top = data
          .filter((r) => !r.fork && !r.archived)
          .sort(
            (a, b) =>
              b.stargazers_count - a.stargazers_count ||
              +new Date(b.updated_at) - +new Date(a.updated_at)
          )
          .slice(0, 6);
        setRepos(top);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="mt-16 md:mt-24" aria-label="Live GitHub projects">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6 px-2 md:px-0">
        <div>
          <div className="text-xs font-black uppercase text-[#0067b8] tracking-widest mb-2">
            Open Source · Live from GitHub API
          </div>
          <h2 className="text-xl md:text-3xl font-semibold text-[#242424] dark:text-white">
            GitHub Projects
          </h2>
        </div>
        <a
          href={`https://github.com/${GITHUB_USER}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#0067b8] hover:underline"
        >
          <BrandIcon name="GitHub" size={16} /> github.com/{GITHUB_USER}
          <ArrowRight size={15} />
        </a>
      </div>

      {repos === null && !failed && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-44 animate-pulse bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-[#333]"
            />
          ))}
        </div>
      )}

      {failed && (
        <div className="border border-gray-200 dark:border-[#333] bg-white dark:bg-[#1a1a1a] p-7">
          <p className="text-sm text-[#505050] dark:text-gray-300 font-medium">
            Live GitHub projects could not be loaded right now.{" "}
            <a
              href={`https://github.com/${GITHUB_USER}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0067b8] font-bold hover:underline"
            >
              View all repositories on GitHub
            </a>
            .
          </p>
        </div>
      )}

      {repos !== null && repos.length > 0 && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
          {repos.map((repo) => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-[#333] p-5 md:p-6 shadow-[0_2px_4px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.1)] hover:border-[#0067b8] hover:-translate-y-0.5 transition-all"
            >
              <span className="flex items-center gap-2.5 mb-3">
                <BrandIcon name="GitHub" size={20} />
                <span className="font-bold text-[#0067b8] break-all leading-snug">
                  {repo.name}
                </span>
              </span>
              <span className="text-xs sm:text-sm text-[#505050] dark:text-gray-300 leading-relaxed line-clamp-3 flex-grow">
                {repo.description || "Open source project by Abu Bakar Siddique."}
              </span>
              <span className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-5 text-xs font-semibold text-[#505050] dark:text-gray-400">
                {repo.language && (
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#0067b8]" />
                    {repo.language}
                  </span>
                )}
                <span className="inline-flex items-center gap-1">
                  <Star size={14} className="text-[#e3a008]" /> {repo.stargazers_count}
                </span>
                <span className="inline-flex items-center gap-1">
                  <GitFork size={14} /> {repo.forks_count}
                </span>
                <span>Updated {formatUpdated(repo.updated_at)}</span>
              </span>
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
