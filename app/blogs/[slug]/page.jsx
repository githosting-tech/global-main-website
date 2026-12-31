import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import PageHeader from "@/components/common/PageHeader";
import { Calendar, User, ArrowLeft, ArrowRight } from "lucide-react";
import { blogsData } from "@/lib/data/extraPagesData";
import { getPublicBlogsFromDb } from "@/lib/admin/dbStore";
import JsonLd from "@/components/seo/JsonLd";
import { INSTITUTION_NAME, SITE_URL, createPageMetadata } from "@/lib/seo/siteConfig";

export const dynamic = "force-dynamic";

async function loadBlogs() {
  try {
    const dbBlogs = await getPublicBlogsFromDb();
    if (Array.isArray(dbBlogs) && dbBlogs.length > 0) return dbBlogs;
  } catch (error) {
    console.error("[BlogDetailPage DB Fallback]", error?.message || error);
  }
  return blogsData;
}

function formatSeoTitle(title) {
  if (title.length <= 51) return title;
  const trimmed = title.slice(0, 49);
  const lastSpace = trimmed.lastIndexOf(" ");
  return (lastSpace > 30 ? trimmed.slice(0, lastSpace) : trimmed).trim();
}

function formatSeoDescription(excerpt) {
  if (excerpt.length <= 160) return excerpt;
  const trimmed = excerpt.slice(0, 157);
  const lastSpace = trimmed.lastIndexOf(" ");
  return `${(lastSpace > 120 ? trimmed.slice(0, lastSpace) : trimmed).trim()}...`;
}

export function generateStaticParams() {
  return blogsData.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const allBlogs = await loadBlogs();
  const post = allBlogs.find((b) => b.slug === slug);
  if (!post) {
    return {
      title: "Blog Article Not Found",
      robots: { index: false, follow: false },
    };
  }
  return createPageMetadata({
    title: formatSeoTitle(post.title),
    description: formatSeoDescription(post.excerpt),
    path: `/blogs/${post.slug}`,
    keywords: [post.category, "BGIEM Jabalpur", "BGIEM Blogs", post.author],
    image: post.bannerImage || post.image,
    type: "article",
  });
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const allBlogs = await loadBlogs();
  const post = allBlogs.find((b) => b.slug === slug);
  if (!post) notFound();

  const related = allBlogs.filter((b) => b.slug !== post.slug);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: `${SITE_URL}${post.bannerImage || post.image}`,
    author: {
      "@type": "Organization",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: INSTITUTION_NAME,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/logo1.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/blogs/${post.slug}`,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Blogs", item: `${SITE_URL}/blogs` },
      { "@type": "ListItem", position: 3, name: post.title, item: `${SITE_URL}/blogs/${post.slug}` },
    ],
  };

  return (
    <div className="bg-[#FFFCF7] text-[#242126]">
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbSchema} />
      <PageHeader
        badge={post.category}
        title={post.title}
        subtitle={post.excerpt}
        breadcrumbs={[
          { label: "Blogs", href: "/blogs" },
          { label: post.category },
        ]}
      />

      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-gray-600">
            <Link
              href="/blogs"
              className="inline-flex items-center gap-1.5 font-bold text-[#A30D2D] hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to All Blogs
            </Link>

            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#C5A15B]" />
                {post.date}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <User className="h-4 w-4 text-[#A30D2D]" />
                {post.author}
              </span>
            </div>
          </div>

          <div className="relative h-72 sm:h-96 w-full overflow-hidden rounded-3xl border border-[#C5A15B]/35 shadow-lg">
            <Image
              src={post.bannerImage || post.image}
              alt={post.title}
              fill
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover"
              priority
            />
          </div>

          <article className="rounded-3xl border border-[#C5A15B]/30 bg-white p-6 sm:p-10 shadow-sm space-y-5">
            {post.paragraphs.map((para, idx) => (
              <p
                key={idx}
                className="text-sm sm:text-base leading-[1.85] text-[#242126]"
              >
                {para}
              </p>
            ))}
          </article>

          {/* More Blogs */}
          <div className="pt-6 space-y-4">
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#12395B]">
              More Articles from BGIEM
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/blogs/${item.slug}`}
                  className="group rounded-2xl border border-[#C5A15B]/35 bg-white p-4 shadow-xs hover:border-[#A30D2D] transition-colors flex flex-col justify-between gap-3"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase text-[#A30D2D]">
                      {item.category} • {item.date}
                    </span>
                    <h3 className="mt-1 text-sm font-bold text-[#12395B] group-hover:text-[#A30D2D] line-clamp-2">
                      {item.title}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#A30D2D]">
                    Read <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

