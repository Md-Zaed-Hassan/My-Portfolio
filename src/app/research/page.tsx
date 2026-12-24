import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata("/research", "Multimodal AI Research", "First-author ICISET 2024 conference research on Bengali elderly care, YOLOv8 medicine recognition, fall detection and retrieval-augmented generation.");
import Image from "next/image";
import DocumentViewer from "@/components/DocumentViewer";
import ResearchDemo from "@/components/ResearchDemo";

const title = "Health Trauma and Wellbeing Assistant for Bengali Seniors in Household: A Multimodal Approach";
const paperSchema = {
  "@context": "https://schema.org",
  "@type": "ScholarlyArticle",
  "@id": "https://md-zaed-hassan.vercel.app/research#paper",
  name: title,
  headline: title,
  url: "https://md-zaed-hassan.vercel.app/research",
  author: [
    { "@type": "Person", "@id": "https://md-zaed-hassan.vercel.app/#person", name: "Md. Zaed Hassan", sameAs: "https://orcid.org/0009-0001-3383-4306" },
    ...["Md. Al-Amin", "Tamzid Islam", "Md. Khalilur Rhaman", "Sayantan Roy Arko"].map(name => ({ "@type": "Person", name })),
  ],
  description: "Multimodal research prototype to support older adults living independently in Bangladesh, combining medicine recognition, fall detection, reminders and conversational companionship.",
  keywords: ["Computer vision", "YOLOv8", "Retrieval-augmented generation", "Elderly care", "Assistive technology"],
};
const video = "https://drive.google.com/file/d/1GallLc7fn8GVWrA1JfW0d-jLcKlRJI5-";
const metrics = [["100+", "Survey participants"], ["2,961", "Custom medicine images"], ["21", "Medicine types"], ["10,793", "Fall detection images"]];
const modules = [
  ["Medicine recognition", "YOLOv8, custom image collection and polygon annotation using Roboflow."],
  ["Fall detection", "Real-time webcam detection with audible alerts and caregiver email notifications."],
  ["Conversational AI", "Retrieval-augmented generation using LangChain, GPT-4 Turbo and bilingual speech interaction."],
  ["Reminders & emergency assistance", "Bengali and English task reminders and voice-triggered emergency notifications."],
];
export default function Research() {
  return (
    <main id="main-content" className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(paperSchema).replace(/</g, "\\u003c") }} />
      <p className="text-sm font-semibold uppercase tracking-widest text-sky-300">Academic portfolio</p>
      <h1 className="mt-4 text-4xl font-bold text-white sm:text-5xl">Research</h1>
      <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-300">Applied artificial intelligence, computer vision and human-centered assistive technology.</p>
      <article className="mt-10 rounded-3xl border border-sky-400/30 bg-slate-900/80 p-6 sm:p-10">
        <p className="text-sm font-semibold text-sky-300">IEEE · ICISET 2024 · First author & conference presenter</p>
        <h2 className="mt-4 text-2xl font-bold leading-tight text-white sm:text-4xl">{title}</h2>
        <p className="mt-5 text-slate-300"><strong className="text-white">Md. Zaed Hassan</strong>, Md. Al-Amin, Tamzid Islam, Md. Khalilur Rhaman and Sayantan Roy Arko</p>
        <p className="mt-3 text-sm text-slate-400">BRAC University · Chittagong, Bangladesh · 26–27 October 2024 · Presented 27 October · Paper 309</p>
        <h3 className="mt-8 text-xl font-semibold text-white">Research overview</h3>
        <p className="mt-3 leading-8 text-slate-300">Our team developed a multimodal research prototype to support older adults living independently in Bangladesh. It combines medicine recognition, fall detection, reminders and conversational companionship in a single assistive system.</p>
        <div className="mt-6 flex flex-wrap gap-4">
          <a className="rounded-lg border border-white/20 px-5 py-3 text-white" href="https://www.linkedin.com/in/md-zaed-hassan/" target="_blank" rel="noopener noreferrer">Connect on LinkedIn ↗</a>
          <a className="rounded-lg border border-white/20 px-5 py-3 text-white" href="https://orcid.org/0009-0001-3383-4306" target="_blank" rel="noopener noreferrer">ORCID ↗</a>
        </div>
      </article>
      <section className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4" aria-label="Research dataset highlights">
        {metrics.map(([value,label]) => <div key={label} className="rounded-2xl border border-white/10 bg-slate-900 p-5"><p className="text-3xl font-bold text-sky-300">{value}</p><p className="mt-2 text-sm text-slate-300">{label}</p></div>)}
      </section>
      <section className="mt-14">
        <h2 className="text-3xl font-bold text-white">Methodology</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">{modules.map(([name,description]) => <article key={name} className="rounded-2xl border border-white/10 bg-slate-900 p-6"><h3 className="text-xl font-semibold text-white">{name}</h3><p className="mt-3 leading-7 text-slate-300">{description}</p></article>)}</div>
      </section>
      <section className="mt-14">
        <h2 className="text-3xl font-bold text-white">Reported model evaluation</h2>
        <div className="mt-6 overflow-x-auto rounded-xl border border-white/10"><table className="w-full text-left text-sm text-slate-200"><thead className="bg-slate-800"><tr>{["Model","Precision","Recall","mAP@50","mAP@50–95"].map(x => <th key={x} scope="col" className="p-4">{x}</th>)}</tr></thead><tbody>{[["Medicine detection","0.90","0.80","0.88","0.84"],["Fall detection","0.874","0.812","0.888","0.585"]].map(row => <tr key={row[0]} className="border-t border-white/10">{row.map((x,i) => i===0 ? <th key={i} scope="row" className="p-4">{x}</th> : <td key={i} className="p-4">{x}</td>)}</tr>)}</tbody></table></div>
        <p className="mt-4 text-sm leading-6 text-slate-400">Metrics from the paper&apos;s methodology section. Prototype evaluation is not clinical validation; medicine detection covered 21 types and fall detection requires sufficient camera visibility.</p>
      </section>
      <section className="mt-14">
        <h2 className="text-3xl font-bold text-white">Prototype demonstration</h2>
        <ResearchDemo url={video} />
        <a className="mt-4 inline-block font-semibold text-sky-300 underline" href={video + "/view"} target="_blank" rel="noopener noreferrer">Open demo video in Google Drive ↗</a>
      </section>
      <section className="mt-14 rounded-2xl border border-white/10 bg-slate-900 p-6">
        <h2 className="text-2xl font-bold text-white">Conference presentation & research poster</h2>
        <p className="mt-3 leading-7 text-slate-300">Presented at ICISET on 27 October 2024. The accompanying 22-slide presentation covers survey findings, model evaluation, prototype interface and future work. The BRAC University research poster is titled Medication Assistant Companion Bot for Elderly.</p>
        <div className="relative mt-6 h-[600px] rounded-xl bg-slate-950"><Image src="/assets/research/poster.webp" alt="Original research poster" fill sizes="100vw" className="object-contain" /></div>
        
        <DocumentViewer title="Conference presentation" folder="/assets/slides/presentation" count={22} />
      </section>
      <section className="mt-10 rounded-2xl border border-white/10 p-6">
        <h2 className="text-xl font-bold text-white">Suggested citation</h2>
        <p className="mt-3 select-all leading-7 text-slate-300">M. Z. Hassan, M. Al-Amin, T. Islam, M. K. Rhaman, and S. R. Arko, “{title},” 2024 4th International Conference on Innovations in Science, Engineering and Technology (ICISET), Chittagong, Bangladesh, 2024.</p>
        <p className="mt-4 text-sm text-slate-400">Acknowledging the contributions of our late teammate Md. Nazmul Islam, as recognized in the paper.</p>
      </section>
    </main>
  );
}
