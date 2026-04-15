// src/app/news/[id]/page.js

import { featuredNews } from "@/components/data/hero";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default async function NewsPage({ params }) {
  const { id } = await params;
  const newsItem = featuredNews.find((item) => item.id === id);

  if (!newsItem) notFound();

  // Filter out current news for the "More News" section
  const relatedNews = featuredNews.filter((item) => item.id !== id);

  return (
    <main className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
      {/* Article Column */}
      <article className="lg:col-span-2">
        <Link
          href="/"
          className="inline-flex items-center text-primary font-semibold mb-8 hover:underline"
        >
          <ArrowLeft size={16} className="mr-2" /> Back to Home
        </Link>

        <h1 className="text-4xl lg:text-5xl font-extrabold text-primary leading-tight mb-6">
          {newsItem.title}
        </h1>

        {/* Optimized Image Container */}
        <div className="relative aspect-video w-full mb-10 overflow-hidden rounded-[var(--radius-lg)] shadow-lg">
          <Image
            src={newsItem.image}
            alt={newsItem.title}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 66vw"
            priority
          />
        </div>

        <div className="prose lg:prose-lg max-w-none text-text-secondary">
          <p className="text-xl leading-relaxed text-text-primary mb-6">
            {newsItem.excerpt}
          </p>
          <p>Additional article body content would go here...</p>
        </div>
      </article>

      {/* Sidebar: More News Card Section */}
      <aside className="lg:col-span-1">
        <div className="sticky top-24">
          <h3 className="text-lg font-bold text-primary mb-6 border-b-2 border-accent pb-2">
            More News
          </h3>
          <div className="flex flex-col gap-4">
            {relatedNews.map((item) => (
              <Link
                key={item.id}
                href={`/news/${item.id}`}
                className="group block"
              >
                <div className="flex gap-4 items-start">
                  <div className="relative w-24 h-20 rounded-[var(--radius-sm)] overflow-hidden shrink-0">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <h4 className="text-sm font-bold text-text-primary group-hover:text-primary line-clamp-3">
                    {item.title}
                  </h4>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </aside>
    </main>
  );
}