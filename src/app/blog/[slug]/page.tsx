import PageHeading from "@/components/layout/PageHeading";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { routes } from "@/config/site";
import { blogPosts, blogPostPath } from "@/data/blog";
import { openGraphFor } from "@/lib/seo";

type BlogPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }));
}

async function getPost({ params }: BlogPageProps) {
  const { slug } = await params;
  const post = blogPosts.find((entry) => entry.slug === slug);
  if (!post) notFound();
  return post;
}

export async function generateMetadata(props: BlogPageProps): Promise<Metadata> {
  const post = await getPost(props);
  const path = blogPostPath(post.slug);

  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: path },
    openGraph: openGraphFor(path, { type: "article", images: [{ url: post.image.src, alt: post.image.alt }] }),
    robots: { index: false, follow: true },
  };
}

export default async function BlogPostPage(props: BlogPageProps) {
  const post = await getPost(props);
  const relatedPosts = blogPosts.filter((entry) => entry.slug !== post.slug);

  return (
    <main className="bg-white">
      <article>
        <div className="bg-mist pt-5 sm:pt-8">
          <div className="container-site">
            <Link href={routes.blog} className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-primary-strong hover:underline">
              <ArrowLeft aria-hidden="true" className="size-4" /> Back to blog
            </Link>
            <header className="pb-7 pt-5 sm:pb-10 sm:pt-8">
              <p className="w-fit rounded-full bg-accent-soft px-3 py-1 text-sm font-bold text-primary-strong">{post.category}</p>
              <PageHeading className="mt-4 max-w-4xl text-balance font-display text-4xl leading-none tracking-tight text-navy sm:text-6xl">{post.title}</PageHeading>
              <p className="mt-5 max-w-2xl text-lg leading-7 text-muted">{post.summary}</p>
            </header>
            <div className="relative aspect-[4/3] overflow-hidden rounded-t-3xl bg-navy-deep sm:aspect-[2.4/1]">
              <Image src={post.image.src} alt={post.image.alt} fill preload sizes="(min-width: 1280px) 72rem, 100vw" className="object-cover" style={{ objectPosition: post.image.position }} />
            </div>
          </div>
        </div>
        <div className="container-site grid gap-8 py-9 sm:py-14 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
          <nav aria-labelledby="article-contents" className="self-start rounded-2xl border border-line bg-mist p-5 lg:sticky lg:top-24">
            <h2 id="article-contents" className="font-display text-xl text-navy">In this guide</h2>
            <ul className="mt-2 divide-y divide-line">
              {post.sections.map((section, index) => (
                <li key={section.heading}>
                  <a href={`#section-${index + 1}`} className="flex min-h-11 items-center justify-between gap-3 py-2 text-sm font-semibold text-primary-strong hover:underline">
                    {section.heading} <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="max-w-prose divide-y divide-line">
            {post.sections.map((section, index) => (
              <section key={section.heading} id={`section-${index + 1}`} className="scroll-mt-24 py-7 first:pt-0">
                <h2 className="text-balance font-display text-2xl leading-tight text-navy sm:text-3xl">{section.heading}</h2>
                <p className="mt-3 text-base leading-8 text-muted sm:text-lg">{section.text}</p>
              </section>
            ))}
          </div>
        </div>
      </article>
      {relatedPosts.length > 0 && (
        <section aria-labelledby="related-blog-title" className="border-t border-line bg-mist py-10 sm:py-14">
          <div className="container-site">
            <h2 id="related-blog-title" className="mb-6 font-display text-3xl tracking-tight text-navy">Keep reading</h2>
            <ul className="grid gap-4 sm:grid-cols-2">
              {relatedPosts.map((entry) => (
                <li key={entry.slug}>
                  <Link href={blogPostPath(entry.slug)} className="group flex h-full items-center gap-4 rounded-2xl border border-line bg-white p-3 hover:border-primary sm:p-4">
                    <div className="relative aspect-square w-20 shrink-0 overflow-hidden rounded-xl bg-accent-soft sm:w-24">
                      <Image src={entry.image.src} alt="" fill sizes="6rem" className="object-cover" style={{ objectPosition: entry.image.position }} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-primary-strong">{entry.category}</p>
                      <h3 className="mt-1 font-display text-lg leading-tight text-navy sm:text-xl">{entry.title}</h3>
                    </div>
                    <ArrowUpRight aria-hidden="true" className="ml-auto size-4 shrink-0 text-primary-strong" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </main>
  );
}
