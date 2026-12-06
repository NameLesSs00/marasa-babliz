import type { Metadata } from "next";
import TripTypesPage from "@/components/UserComp/TripTypes/TripTypesPage";
import { getLocalizedRouteMetadata } from "@/shared/utils/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ local: string }>;
}): Promise<Metadata> {
  const { local } = await params;
  return getLocalizedRouteMetadata(
    local,
    "trip-types",
    "/experiences",
    "/home/experiences/red-sea-reef-unsplash.jpg"
  );
}

export default function ExperiencesRoute() {
  return <TripTypesPage />;
}
