import ShipDetailsPage from "@/components/UserComp/Ships/ShipDetailsPage";

interface ShipDetailsRouteProps {
  params: Promise<{ local: string; slug: string }>;
}

export default async function ShipDetailsRoute({
  params,
}: ShipDetailsRouteProps) {
  const { slug } = await params;
  return <ShipDetailsPage slug={slug} />;
}
