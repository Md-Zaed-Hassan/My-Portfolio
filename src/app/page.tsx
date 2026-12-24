import { pageMetadata } from "@/lib/seo";
export const metadata = {
  ...pageMetadata("", "Software Engineer & Applied AI Researcher", "Md. Zaed Hassan (Shams), software engineer at LEADS Corporation and BRAC University CSE graduate. Enterprise FinTech, C#, .NET, Oracle PL/SQL and multimodal AI research."),
  title: { absolute: "Md Zaed Hassan | Software Engineer & Applied AI Researcher" },
};
import Image from "next/image";
import Link from "next/link";

const focusAreas = [
  { title: "Software engineering", description: "Backend development, enterprise .NET applications, and scalable software architecture." },
  { title: "AI & machine learning", description: "Exploring large language models, computer vision, and advanced machine learning." },
  { title: "Creative work", description: "Freelance video editing and graphic design with an emphasis on clear communication." },
];

export default function Home() {
  return (
    <main id="main-content" className="mx-auto w-full max-w-6xl px-5 pb-20 pt-14 sm:px-8 lg:pt-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"ProfilePage","url":"https://md-zaed-hassan.vercel.app","mainEntity":{"@type":"Person","@id":"https://md-zaed-hassan.vercel.app/#person","name":"Md. Zaed Hassan","alternateName":["Md Zaed Hassan","Md. Zaed Hassan Shams","Md Zaed Hassan Shams"],"url":"https://md-zaed-hassan.vercel.app","image":"https://md-zaed-hassan.vercel.app/profile.jpg","jobTitle":"Software Engineer","worksFor":{"@type":"Organization","name":"LEADS Corporation"},"alumniOf":{"@type":"CollegeOrUniversity","name":"BRAC University"},"sameAs":["https://github.com/Md-Zaed-Hassan","https://www.linkedin.com/in/md-zaed-hassan/","https://orcid.org/0009-0001-3383-4306"],"knowsAbout":["C#","ASP.NET","Oracle PL/SQL","FinTech","Computer Vision","Retrieval-Augmented Generation"]}}).replace(/</g, "\\u003c") }} />
      <section aria-labelledby="hero-title" className="grid items-center gap-10 border-b border-white/10 pb-16 lg:grid-cols-[1fr_auto] lg:gap-16">
        <div>
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.24em] text-sky-300">Software Engineer · AI Researcher · Computer Science Graduate</p>
          <h1 id="hero-title" className="max-w-3xl text-5xl font-bold tracking-tight text-white sm:text-6xl">Md. Zaed Hassan</h1>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-slate-200 sm:text-2xl">
            Building enterprise software and researching applied artificial intelligence.
          </p>
          <p className="mt-5 max-w-2xl leading-8 text-slate-300">
            I am a software engineer at LEADS Corporation in Bangladesh and a Computer Science and Engineering graduate of BRAC University. My enterprise FinTech work involves C#, ASP.NET, Oracle PL/SQL and backend development. My applied AI research explores computer vision and retrieval-augmented generation.
            My work and interests also extend to video editing and graphic design, connecting technical problem-solving with visual communication.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/software" className="rounded-lg bg-sky-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-sky-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300">Explore software projects</Link>
            <Link href="/resume" className="rounded-lg border border-white/30 px-6 py-3 font-semibold text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300">View résumé</Link>
            <a href="mailto:mdzaedhassansams@gmail.com" className="rounded-lg border border-white/30 px-6 py-3 font-semibold text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300">Contact me</a>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-300">
            <a href="https://github.com/Md-Zaed-Hassan" target="_blank" rel="noopener noreferrer" className="underline decoration-slate-500 underline-offset-4 hover:text-white">GitHub ↗</a>
            <a href="https://www.linkedin.com/in/md-zaed-hassan/" target="_blank" rel="noopener noreferrer" className="underline decoration-slate-500 underline-offset-4 hover:text-white">LinkedIn ↗</a>
            <a href="https://orcid.org/0009-0001-3383-4306" target="_blank" rel="noopener noreferrer" className="underline decoration-slate-500 underline-offset-4 hover:text-white">ORCID ↗</a>
            <a href="https://www.hackerrank.com/profile/md_zaed_hassan" target="_blank" rel="noopener noreferrer" className="underline decoration-slate-500 underline-offset-4 hover:text-white">HackerRank ↗</a>
          </div>
        </div>
        <div className="mx-auto rounded-3xl border border-white/15 bg-slate-800/60 p-3 shadow-2xl lg:mx-0">
          <Image src="/profile.jpg" alt="Portrait of Md. Zaed Hassan" width={280} height={280} priority className="aspect-square rounded-2xl object-cover" />
        </div>
      </section>

      <section className="mt-10 rounded-2xl border border-sky-400/30 bg-slate-900 p-7 sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-widest text-sky-300">Featured research · IEEE ICISET 2024</p>
        <h2 className="mt-3 text-2xl font-bold text-white">Multimodal AI for Bengali elderly care</h2>
        <p className="mt-3 leading-7 text-slate-300">First author and conference presenter. Our research combines computer vision, medicine recognition, fall detection and retrieval-augmented conversational AI.</p>
        <Link href="/research" className="mt-6 inline-block rounded-lg bg-sky-400 px-5 py-3 font-semibold text-slate-950">Explore research →</Link>
      </section>
      <section aria-labelledby="focus-title" className="py-16">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-300">Professional interests</p>
          <h2 id="focus-title" className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Engineering, exploration, and creative practice</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {focusAreas.map((area) => (
            <article key={area.title} className="rounded-2xl border border-white/10 bg-slate-900/80 p-7 shadow-lg">
              <h3 className="text-xl font-semibold text-white">{area.title}</h3>
              <p className="mt-4 leading-7 text-slate-300">{area.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="explore-title" className="rounded-2xl border border-white/10 bg-slate-900/80 p-7 sm:p-10">
        <h2 id="explore-title" className="text-2xl font-semibold text-white">Explore my work</h2>
        <p className="mt-3 max-w-2xl leading-7 text-slate-300">Browse my public software repositories, graphic design gallery, and résumé. Explore my conference research and conference presentation as well.</p>
        <div className="mt-7 flex flex-wrap gap-5">
          <Link href="/software" className="font-semibold text-sky-300 underline-offset-4 hover:underline">Software projects →</Link>
          <Link href="/graphics" className="font-semibold text-sky-300 underline-offset-4 hover:underline">Graphic design →</Link>
          <Link href="/achievements" className="font-semibold text-sky-300 underline-offset-4 hover:underline">Achievements →</Link>
        </div>
      </section>
    </main>
  );
}
