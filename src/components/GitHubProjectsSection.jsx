"use client";

import { useEffect, useState } from "react";

const GITHUB_USER = "Md-Zaed-Hassan";

export default function GitHubProjectsSection({ githubUsername = GITHUB_USER }) {
  const [projects, setProjects] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      setStatus("loading");
      try {
        const response = await fetch(
          `https://api.github.com/users/${encodeURIComponent(githubUsername)}/repos?sort=updated&per_page=100&type=owner`,
          { signal: controller.signal, headers: { Accept: "application/vnd.github+json" } }
        );
        if (!response.ok) throw new Error("GitHub repositories could not be retrieved.");
        const data = await response.json();
        if (!Array.isArray(data)) throw new Error("Unexpected response from GitHub.");

        setProjects(
          data
            .filter((repo) => !repo.fork && !repo.archived && !repo.private)
            .sort((a, b) => b.stargazers_count - a.stargazers_count || new Date(b.pushed_at) - new Date(a.pushed_at))
            .slice(0, 9)
            .map((repo) => ({
              id: repo.id,
              name: repo.name,
              description: repo.description,
              language: repo.language,
              url: repo.html_url,
              homepage: /^https:\/\//i.test(repo.homepage || "") ? repo.homepage : null,
              stars: repo.stargazers_count,
            }))
        );
        setStatus("ready");
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("GitHub repository request failed:", error);
          setStatus("error");
        }
      }
    }

    load();
    return () => controller.abort();
  }, [githubUsername]);

  return (
    <section id="projects" aria-label="Public GitHub projects" className="mt-10">
      {status === "loading" && <p role="status" className="text-slate-300">Loading public repositories…</p>}
      {status === "error" && (
        <p role="alert" className="rounded-xl border border-amber-400/30 bg-slate-900 p-6 text-slate-200">
          GitHub project data is temporarily unavailable.{" "}
          <a className="text-sky-300 underline" href={`https://github.com/${githubUsername}?tab=repositories`} target="_blank" rel="noopener noreferrer">Browse repositories on GitHub ↗</a>
        </p>
      )}
      {status === "ready" && projects.length === 0 && <p className="text-slate-300">No public original repositories are currently available.</p>}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <article key={project.id} className="flex flex-col rounded-2xl border border-white/10 bg-slate-900/90 p-7 shadow-lg transition hover:border-sky-400/40">
            <div className="mb-5 flex items-center justify-between gap-3">
              <span className="rounded-full border border-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-300">{project.language || "Repository"}</span>
              <span className="text-xs text-slate-400" aria-label={`${project.stars} GitHub stars`}>★ {project.stars}</span>
            </div>
            <h2 className="break-words text-xl font-semibold text-white">{project.name.replace(/[-_]/g, " ")}</h2>
            <p className="mt-3 flex-1 leading-7 text-slate-300">{project.description || "View the source repository for project details."}</p>
            <div className="mt-7 flex flex-wrap gap-5 text-sm font-semibold">
              <a href={project.url} target="_blank" rel="noopener noreferrer" className="text-sky-300 underline-offset-4 hover:underline">Source code ↗</a>
              {project.homepage && <a href={project.homepage} target="_blank" rel="noopener noreferrer" className="text-sky-300 underline-offset-4 hover:underline">Project website ↗</a>}
            </div>
          </article>
        ))}
      </div>
      <p className="mt-9 text-sm text-slate-400">
        Projects are drawn from public GitHub metadata.{" "}
        <a href={`https://github.com/${githubUsername}?tab=repositories`} target="_blank" rel="noopener noreferrer" className="text-sky-300 underline-offset-4 hover:underline">View all public repositories ↗</a>
      </p>
    </section>
  );
}
