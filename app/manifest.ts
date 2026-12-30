import type { MetadataRoute } from "next";
import { getSite } from "@/lib/content";

/** Name, colours and icon used when someone adds the site to a phone's home screen. */
export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const site = await getSite();
  return {
    name: site.name,
    short_name: site.name,
    description: site.description,
    start_url: "/",
    display: "minimal-ui",
    background_color: "#eef5fa",
    theme_color: "#c8dff0",
    icons: [{ src: "/logo-192.png", sizes: "192x192", type: "image/png" }],
  };
}
