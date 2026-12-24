"use client";

import { useState } from "react";

export default function ResearchDemo({ url }: { url: string }) {
  const [loaded, setLoaded] = useState(false);

  return loaded ? (
    <iframe className="mt-6 aspect-video w-full rounded-2xl border border-white/10 bg-black" src={url + "/preview"} title="Multimodal elderly care research prototype demonstration" allow="autoplay; fullscreen" allowFullScreen />
  ) : (
    <div className="mt-6 flex min-h-52 flex-col items-center justify-center gap-4 rounded-2xl border border-white/10 bg-slate-950 p-6 text-center">
      <p className="text-sm text-slate-300">The demonstration is hosted on Google Drive. Load the embedded player to view it here.</p>
      <button type="button" onClick={() => setLoaded(true)} className="rounded-lg bg-sky-400 px-5 py-3 font-semibold text-slate-950 hover:bg-sky-300">Load research demonstration</button>
    </div>
  );
}
