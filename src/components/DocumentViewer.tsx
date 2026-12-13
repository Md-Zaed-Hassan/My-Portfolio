"use client";
import { useState } from "react";
import Image from "next/image";
export default function DocumentViewer({title,folder,count}:{title:string;folder:string;count:number}) {
 const [page,setPage]=useState(1);
 const [zoom,setZoom]=useState(false);
 return <section className="mt-5 overflow-hidden rounded-xl border border-white/10 bg-slate-950">
 <div className="overflow-auto"><div className={zoom?"relative aspect-video min-w-[1000px]":"relative aspect-video w-full"}><Image unoptimized src={folder+"/"+page+".webp"} alt={title+" — slide "+page} fill sizes="100vw" className="object-contain" draggable={false}/></div></div>
 <div className="flex flex-wrap items-center justify-center gap-4 p-3 text-sm text-white"><button disabled={page===1} onClick={()=>setPage(p=>p-1)} className="rounded border px-3 py-2 disabled:opacity-30">Previous</button><span aria-live="polite">{page} / {count}</span><button disabled={page===count} onClick={()=>setPage(p=>p+1)} className="rounded border px-3 py-2 disabled:opacity-30">Next</button><button onClick={()=>setZoom(z=>!z)} className="rounded border px-3 py-2">{zoom?"Fit":"Zoom"}</button></div>
 </section>;
}
