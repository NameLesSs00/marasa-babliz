import type { Metadata } from "next";
import DestinationsPage from "@/components/UserComp/Destinations/DestinationsPage";
import { getLocalizedRouteMetadata } from "@/shared/utils/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ local: string }>;
}): Promise<Metadata> {
  const { local } = await params;
  return getLocalizedRouteMetadata(
    local,
    "destinations",
    "/dive-sites",
    "/home/ready-to-discover/coral-reef.png"
  );
}

export default function DiveSitesRoute() {
  return <DestinationsPage />;
}
