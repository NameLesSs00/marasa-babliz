import type { Metadata } from "next";
import ShipDetailsPage from "@/components/UserComp/Ships/ShipDetailsPage";
import {
  buildPageMetadata,
  fetchShipSeo,
  getLocalizedRouteMetadata,
} from "@/shared/utils/seo";

interface ShipDetailsRouteProps {
  params: Promise<{ local: string; slug: string }>;
}

export async function generateMetadata({
  params,
}: ShipDetailsRouteProps): Promise<Metadata> {
  const { local, slug } = await params;
  const pathSuffix = `/ships/${encodeURIComponent(slug)}`;
  const seo = await fetchShipSeo(slug, local);

  if (!seo) {
    return getLocalizedRouteMetadata(local, "ships", pathSuffix);
  }

  return buildPageMetadata({
    locale: local,
    pathSuffix,
    title: seo.title,
    description: seo.description,
    image: seo.image,
  });
}

export default async function ShipDetailsRoute({
  params,
}: ShipDetailsRouteProps) {
  const { slug } = await params;
  return <ShipDetailsPage slug={slug} />;
}
