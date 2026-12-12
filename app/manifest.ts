import type { MetadataRoute } from "next";
import { SITE_NAME } from "@/shared/utils/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_NAME} | Red Sea Diving & Sea Trips`,
    short_name: SITE_NAME,
    description:
      "Explore Marsa Alam and the Red Sea with Marsa Bubbles: diving, liveaboard ships, PADI courses, and coastal excursions.",
    start_url: "/en",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#09395A",
    icons: [
      {
        src: "/marsa-bubbles-icon.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
