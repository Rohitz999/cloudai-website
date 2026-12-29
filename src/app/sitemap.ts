import type { MetadataRoute } from "next";
import { nav, site } from "@/lib/config";
export default function sitemap(): MetadataRoute.Sitemap { return ["", ...nav].map((p) => ({ url: `${site.url}/${p}` })); }
