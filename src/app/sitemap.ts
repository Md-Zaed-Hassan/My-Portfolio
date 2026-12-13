import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
 return ["", "/software", "/research", "/achievements", "/resume", "/graphics"].map(path => ({url: "https://md-zaed-hassan.vercel.app"+path}));
}
