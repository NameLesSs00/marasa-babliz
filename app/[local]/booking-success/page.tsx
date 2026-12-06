import type { Metadata } from "next";
import { Suspense } from "react";
import BookingSuccessPage from "@/components/UserComp/BookingSuccess/BookingSuccessPage";
import { buildPageMetadata } from "@/shared/utils/seo";

interface PageProps {
  params: Promise<{ local: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { local } = await params;
  return buildPageMetadata({
    locale: local,
    pathSuffix: "/booking-success",
    title: "Booking Confirmed",
    description: "Your Egypt Travel Swiss booking has been confirmed.",
    noIndex: true,
  });
}

export default async function Page({ params }: PageProps) {
  const { local } = await params;

  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#f7fcfd] flex items-center justify-center p-8">
          <div className="w-8 h-8 border-4 border-[#102c4c]/20 border-t-[#102c4c] rounded-full animate-spin" />
        </div>
      }
    >
      <BookingSuccessPage locale={local} />
    </Suspense>
  );
}
