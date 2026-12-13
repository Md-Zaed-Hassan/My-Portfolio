import type { Metadata } from "next";
export const site = "https://md-zaed-hassan.vercel.app";
export function pageMetadata(path:string,title:string,description:string): Metadata {
 return {title,description,alternates:{canonical:site+path},openGraph:{type:"website",url:site+path,title:title+" | Md. Zaed Hassan",description,siteName:"Md. Zaed Hassan",images:[{url:site+"/profile.jpg",alt:"Md. Zaed Hassan"}]},twitter:{card:"summary",title:title+" | Md. Zaed Hassan",description,images:[site+"/profile.jpg"]}};
}
