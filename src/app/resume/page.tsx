import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata("/resume", "Résumé", "Professional résumé of Md. Zaed Hassan, software engineer in Bangladesh with enterprise FinTech and applied AI research experience.");
import Image from "next/image";

const resumeUrl = "/resume/Md_Zaed_Hassan_resume.pdf";


export default function ResumePage() {
  return (
    <main id="main-content" className="mx-auto min-h-[70vh] max-w-5xl px-5 py-12 sm:px-8">
      <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-300">Background & experience</p>
      <h1 className="mt-3 text-4xl font-bold text-white">Résumé</h1>
      <p className="mt-4 max-w-2xl leading-7 text-slate-300">Review my professional background and download the PDF for your records.</p>
      <div className="mt-7 flex flex-wrap gap-3">
        <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-sky-400 px-6 py-3 font-semibold text-slate-950 hover:bg-sky-300">Open PDF ↗</a>
        <a href={resumeUrl} download className="rounded-lg border border-white/30 px-6 py-3 font-semibold text-white hover:bg-white/10">Download résumé</a>
      </div>
      <div className="mt-9 overflow-hidden rounded-2xl border border-white/10 bg-slate-900 shadow-xl">
        <Image src="/resume/Md_Zaed_Hassan_Resume_Preview.jpg" width={1100} height={1450} alt="Visual preview of Md. Zaed Hassan's résumé; use Open PDF for accessible text." className="h-auto w-full" sizes="(max-width: 1024px) 100vw, 900px" />
      </div>
    </main>
  );
}
