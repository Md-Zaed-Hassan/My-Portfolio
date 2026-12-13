import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = { title: "Achievements & Certifications | Md. Zaed Hassan", description: "Research recognition, business innovation, technical training and community engagement." };
const groups = [
  {title:"Technical certifications & training",items:[
    ["Java (Basic)","HackerRank · September 2024 · Skill certification"],
    ["Feature Engineering for Machine Learning in Python","DataCamp · February 2024 · Course completion"],
    ["Cleaning Data in Python","DataCamp · January 2024 · Course completion"],
    ["2nd AI Agent Bootcamp","CXO Global Alliance · October 2025 · Training participation"],
    ["Google Analytics for Beginners","Google Analytics Academy · Historical credential, expired April 2025"]
  ]},
  {title:"Community engagement",items:[
    ["Yorokobi Utshob","Asia Association of Education and Exchange · Volunteer · November 2022"],
    ["Bongo Marathon 2023","BRAC University Leadership Development Forum · Fundraising event participant"],
    ["Dhaka Literary Festival","Volunteer · 2023"]
  ]}
];
const certificates = [
["ieee-8th-place","IEEE CS BDC Symposium — 8th Place"],["iciset","ICISET conference certificate"],["java-basic","Java Basic"],["course-certificate","Course certificate"],["data-cleaning","Data Cleaning"],["ai-bootcamp","AI Agent Bootcamp"],["google-analytics","Google Analytics"],["yorokobi","Yorokobi Utshob"],["bongo-marathon","Bongo Marathon"],["event-certificate","Event certificate"]
];
const decks = [["joy-to-infinity.pptx","JOY to Infinity"],["tuition-mate.pptx","Tuition Mate"],["afsos-qualifier.pptx","Afsos qualifier"],["afsos-semifinal-part-1.pdf","Afsos semifinal — Part 1"],["afsos-semifinal-part-2.pdf","Afsos semifinal — Part 2"]];
export default function Achievements() {
  return <main id="main-content" className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
    <p className="text-sm font-semibold uppercase tracking-widest text-sky-300">Beyond engineering</p>
    <h1 className="mt-4 text-4xl font-bold text-white sm:text-5xl">Achievements & Certifications</h1>
    <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-300">Research recognition, entrepreneurial thinking, continuous learning and community involvement.</p>
    <article className="mt-10 rounded-3xl border border-amber-400/40 bg-slate-900 p-7 sm:p-10">
      <p className="text-sm font-semibold uppercase tracking-widest text-amber-300">Research recognition · July 2025</p>
      <h2 className="mt-3 text-4xl font-bold text-white">8th Place</h2>
      <p className="mt-3 text-xl font-semibold text-amber-200">IEEE CS BDC Summer Symposium 2025</p>
      <p className="mt-4 leading-7 text-slate-300">Integrating Computer Vision and Conversational AI for Elderly Wellness: A Multimodal Bengali Care Framework · Paper 563 · Team recognition · Hosted by HSTU, Dinajpur, 18–19 July 2025.</p>
      <Link href="/research" className="mt-5 inline-block text-sky-300 underline">Explore my research →</Link>
    </article>
    <section className="mt-14"><h2 className="text-3xl font-bold text-white">Entrepreneurship & Business Innovation</h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <article className="rounded-2xl border border-white/10 bg-slate-900 p-6"><p className="text-sm text-sky-300">Team business concept · Digital entertainment</p><h3 className="mt-2 text-2xl font-bold text-white">JOY to Infinity</h3><p className="mt-3 leading-7 text-slate-300">A proposed affordable OTT platform for Bangladesh, exploring content discovery, subscription models, market analysis and product prototypes.</p></article>
        <article className="rounded-2xl border border-white/10 bg-slate-900 p-6"><p className="text-sm text-sky-300">Team business concept · EdTech</p><h3 className="mt-2 text-2xl font-bold text-white">Tuition Mate</h3><p className="mt-3 leading-7 text-slate-300">A proposed marketplace connecting students with verified tutors, supported by market segmentation, freemium pricing and customer acquisition strategies.</p></article>
      </div>
    </section>
    {groups.map(group => <section key={group.title} className="mt-14"><h2 className="text-3xl font-bold text-white">{group.title}</h2><div className="mt-6 grid gap-4 sm:grid-cols-2">{group.items.map(([name,detail]) => <article key={name} className="rounded-2xl border border-white/10 bg-slate-900 p-6"><h3 className="text-lg font-semibold text-white">{name}</h3><p className="mt-2 text-sm leading-6 text-slate-300">{detail}</p></article>)}</div></section>)}
    <section className="mt-14"><h2 className="text-3xl font-bold text-white">Original certificates</h2><p className="mt-3 text-slate-300">Select a certificate to view its full-resolution image.</p><div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{certificates.map(([file,label]) => <a key={file} href={`/assets/certificates/${file}.webp`} target="_blank" rel="noopener noreferrer" className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900 hover:border-sky-400"><div className="relative aspect-[4/3] bg-slate-950"><Image src={`/assets/certificates/${file}.webp`} alt={label} fill sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw" className="object-contain p-2" /></div><p className="p-4 font-semibold text-white">{label} ↗</p></a>)}</div></section>
    <section className="mt-14"><h2 className="text-3xl font-bold text-white">Original business presentations</h2><div className="mt-6 grid gap-5 sm:grid-cols-2">{decks.map(([file,label]) => <article key={file} className="rounded-xl border border-white/10 bg-slate-900 p-6"><p className="mb-3 text-xs font-semibold uppercase tracking-widest text-sky-300">{file.endsWith(".pdf") ? "PDF document" : "PowerPoint presentation"}</p><h3 className="text-xl font-semibold text-white">{label}</h3><p className="mt-2 text-sm text-slate-300">{file.endsWith(".pdf") ? "View the original slides in a dedicated PDF viewer." : "Open the original deck in PowerPoint or a compatible presentation app."}</p>{file.endsWith(".pdf") && <iframe src={`/assets/business/${file}`} title={label} loading="lazy" className="mt-4 h-80 w-full rounded-lg" />}<a href={`/assets/business/${file}`} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sky-300 underline">{file.endsWith(".pdf") ? "Open PDF" : "Download PowerPoint"} ↗</a></article>)}</div></section>
    <section className="mt-14"><h2 className="text-3xl font-bold text-white">Supporting material</h2><iframe className="mt-6 aspect-video w-full rounded-2xl border border-white/10 bg-slate-900" src="https://drive.google.com/file/d/1h0RzFGEUu2jIkF1FQ5g_rjDHTbkPFeST/preview" title="Portfolio supporting material" loading="lazy" allowFullScreen /><a className="mt-4 inline-block text-sky-300 underline" href="https://drive.google.com/file/d/1h0RzFGEUu2jIkF1FQ5g_rjDHTbkPFeST/view" target="_blank" rel="noopener noreferrer">Open supporting material in Google Drive ↗</a></section>
  </main>;
}
