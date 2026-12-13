import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata("/software", "Software Projects", "Public software engineering and development projects by Md. Zaed Hassan, including backend and AI interests.");
import GitHubProjectsSection from "../../components/GitHubProjectsSection";


export default function SoftwarePage() {
  return (
    <main id="main-content" className="mx-auto min-h-[70vh] w-full max-w-6xl px-5 py-12 sm:px-8">
      <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-300">Selected public work</p>
      <h1 className="mt-3 text-4xl font-bold text-white">Software projects</h1>
      <p className="mt-4 max-w-2xl leading-7 text-slate-300">A live view of public repositories from GitHub. Project details reflect publicly available repository information.</p>
      <GitHubProjectsSection githubUsername="Md-Zaed-Hassan" />
    </main>
  );
}
