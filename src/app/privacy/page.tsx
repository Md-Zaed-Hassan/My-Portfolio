import Link from "next/link";
import { pageMetadata } from "@/lib/seo";

export const metadata = {
  ...pageMetadata("/privacy", "Privacy Notice", "How this personal portfolio handles website analytics and external content."),
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <main id="main-content" className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
      <h1 className="text-4xl font-bold text-white">Privacy notice</h1>
      <p className="mt-4 leading-7 text-slate-300">This personal portfolio is maintained by Md. Zaed Hassan. You can browse its pages, research and projects without consenting to analytics.</p>
      <section className="mt-8 space-y-3 leading-7 text-slate-300">
        <h2 className="text-xl font-semibold text-white">Hosting and essential processing</h2>
        <p>The site is hosted on Vercel. Hosting infrastructure may process technical request information, such as IP addresses and browser details, to deliver and secure the site. See <a href="https://vercel.com/legal/privacy-policy" className="text-sky-300 underline" rel="noopener noreferrer" target="_blank">Vercel&apos;s privacy policy</a>.</p>
        <h2 className="text-xl font-semibold text-white">Optional analytics</h2>
        <p>Google Analytics 4 is used only if you choose to allow analytics. It can collect information such as visited pages, interactions, approximate location, device and browser characteristics, and analytics identifiers. The portfolio does not enable Google signals or advertising personalization in its analytics tag. Analytics is used to understand site usage, not to restrict access to the portfolio.</p>
        <p>Your analytics preference is stored in your browser. You can change it at any time using Cookie settings in the footer. Rejecting analytics prevents the tag from collecting further analytics on this site and removes its first-party analytics cookies. Learn more in <a href="https://policies.google.com/technologies/partner-sites" className="text-sky-300 underline" rel="noopener noreferrer" target="_blank">Google&apos;s information about partner sites</a>.</p>
        <h2 className="text-xl font-semibold text-white">External services</h2>
        <p>The research demonstration is hosted on Google Drive. Loading it or opening external links (including GitHub, LinkedIn and Google Drive) connects your browser to the respective service, which has its own privacy policies. The demonstration requires a separate action before the embedded player loads.</p>
        <h2 className="text-xl font-semibold text-white">Contact</h2>
        <p>For privacy questions, contact <a href="mailto:mdzaedhassansams@gmail.com" className="text-sky-300 underline">mdzaedhassansams@gmail.com</a>.</p>
      </section>
      <Link href="/" className="mt-10 inline-block text-sky-300 underline">Return to portfolio</Link>
    </main>
  );
}
