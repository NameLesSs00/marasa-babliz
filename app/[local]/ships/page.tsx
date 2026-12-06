import type { Metadata } from "next";
import ShipsPage from "@/components/UserComp/Ships/ShipsPage";
import { getLocalizedRouteMetadata } from "@/shared/utils/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ local: string }>;
}): Promise<Metadata> {
  const { local } = await params;
  return getLocalizedRouteMetadata(local, "ships", "/ships");
}

export default function ShipsRoute() {
  return <ShipsPage />;
}
