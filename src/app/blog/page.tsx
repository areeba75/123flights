import PageHeading from "@/components/layout/PageHeading";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Compass } from "lucide-react";
import { routes } from "@/config/site";
import { blogPosts, blogPostPath } from "@/data/blog";
import { openGraphFor } from "@/lib/seo";

const description = "Destination guides, holiday ideas and practical travel tips from 123Flights.";

export const metadata: Metadata = {
  title: "Travel Blog",
  description,
  alternates: { canonical: routes.blog },
  openGraph: openGraphFor(routes.blog),
  robots: { index: false, follow: true },
};

export default function BlogPage() {
  const [featured, ...stories] = blogPosts;

  return (
    <main className="bg-white">
      <section aria-labelledby="blog-title" className="bg-mist pb-10 pt-10 sm:pb-16 sm:pt-14">
        <div className="container-site">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 sm:mb-9">
            <PageHeading id="blog-title" className="font-display text-5xl leading-none tracking-tight text-navy sm:text-7xl">Travel blog<span className="text-primary" aria-hidden="true">.</span></PageHeading>
            <p className="max-w-xs text-base leading-6 text-muted">{description}</p>
          </div>
          {featured && (
            <article className="overflow-hidden rounded-3xl bg-navy-deep text-white shadow-lg">
              <Link
                href={blogPostPath(featured.slug)}
                className="group grid focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-lime md:grid-cols-[1fr_1.4fr]"
              >
                <div className="relative col-start-1 row-start-1 aspect-[5/3] overflow-hidden md:col-start-2 md:aspect-auto md:min-h-[24rem]">
                  <Image src={featured.image.src} alt="" fill preload sizes="(min-width: 768px) 55vw, 100vw" className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" style={{ objectPosition: featured.image.position }} />
                </div>
                <div className="flex flex-col items-start justify-center p-6 sm:p-9 lg:p-12">
                  <p className="inline-flex items-center gap-2 border-b border-lime/45 pb-2 text-sm font-bold text-lime">
                    <Compass aria-hidden="true" className="size-4" /> {featured.category}
                  </p>
                  <h2 className="mt-5 text-balance font-display text-4xl leading-none tracking-tight sm:text-5xl">{featured.title}</h2>
                  <p className="mt-4 max-w-sm text-base leading-7 text-white/85">{featured.summary}</p>
                  <span aria-hidden="true" className="mt-7 inline-flex min-h-11 items-center gap-3 rounded-full bg-lime px-4 text-sm font-bold text-navy-deep">
                    Read the guide <ArrowRight className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </article>
          )}
        </div>
      </section>
      {stories.length > 0 && (
      <section aria-labelledby="stories-title" className="container-site py-10 sm:py-16">
        <div className="mb-6 flex items-center gap-5 sm:mb-8">
          <h2 id="stories-title" className="shrink-0 font-display text-3xl tracking-tight text-navy sm:text-4xl">More to explore</h2>
          <span aria-hidden="true" className="h-px grow bg-line" />
        </div>
        <ul className="grid gap-7 sm:grid-cols-2">
        {stories.map((post) => (
          <li key={post.slug}>
            <Link
              href={blogPostPath(post.slug)}
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-sm motion-safe:transition-shadow hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-accent-soft">
                <Image src={post.image.src} alt="" fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" style={{ objectPosition: post.image.position }} />
              </div>
              <div className="grid flex-1 grid-cols-[1fr_auto] gap-x-4 p-5 sm:p-7">
                <div>
                  <p className="text-sm font-bold text-primary-strong">{post.category}</p>
                  <h3 className="mt-2 text-balance font-display text-2xl leading-tight text-navy sm:text-3xl">{post.title}</h3>
                  <p className="mt-3 text-base leading-6 text-muted">{post.summary}</p>
                </div>
                <span aria-hidden="true" className="flex size-10 items-center justify-center self-start rounded-full bg-accent-soft text-primary-strong group-hover:bg-primary-strong group-hover:text-white motion-safe:transition-colors">
                  <ArrowUpRight className="size-5" />
                </span>
              </div>
            </Link>
          </li>
        ))}
        </ul>
      </section>
      )}
    </main>
  );
}
