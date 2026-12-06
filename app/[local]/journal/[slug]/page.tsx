import type { Metadata } from "next";
import BlogDetailPage from "@/components/UserComp/Blog/BlogDetailPage";
import {
  buildPageMetadata,
  fetchBlogSeo,
  getLocalizedRouteMetadata,
} from "@/shared/utils/seo";

interface JournalDetailRouteProps {
  params: Promise<{ local: string; slug: string }>;
}

export async function generateMetadata({
  params,
}: JournalDetailRouteProps): Promise<Metadata> {
  const { local, slug } = await params;
  const pathSuffix = `/journal/${encodeURIComponent(slug)}`;
  const seo = await fetchBlogSeo(slug, local);

  if (!seo) {
    return getLocalizedRouteMetadata(local, "blog", pathSuffix);
  }

  return buildPageMetadata({
    locale: local,
    pathSuffix,
    title: seo.title,
    description: seo.description,
    image: seo.image,
    type: "article",
  });
}

export default async function JournalDetailRoute({
  params,
}: JournalDetailRouteProps) {
  const { local, slug } = await params;
  return <BlogDetailPage slug={slug} locale={local} />;
}
