import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import InstagramEmbed from "@/components/InstagramEmbed";
import BlogEngagement from "@/components/BlogEngagement";
import { POSTS, getPost, getRelated, isPublished, type Block } from "../posts";
import { connection } from "next/server";

export async function generateStaticParams() {
  return POSTS.filter(isPublished).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  // Dynamic so publish-date gating (which reads the current date) never
  // runs during prerender, where `new Date()` is forbidden.
  await connection();
  const { slug } = await params;
  const post = getPost(slug);
  if (!post || !isPublished(post)) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `https://evplusautorepair.com/blog/${slug}` },
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
    },
  };
}

function renderBlock(block: Block, i: number) {
  if (block.type === "h2") return <h2 key={i}>{block.text}</h2>;
  if (block.type === "myth")
    return (
      <div className="myth" key={i}>
        <div className="m-label">{block.label}</div>
        <p>{block.text}</p>
      </div>
    );
  return <p key={i}>{block.text}</p>;
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <Suspense fallback={<PostSkeleton />}>
      <PostContent slug={slug} />
    </Suspense>
  );
}

function PostSkeleton() {
  return (
    <>
      <SiteNav />
      <div className="page-hero" aria-busy="true">
        <div className="wrap">
          <div className="kicker">EV+ Blog</div>
        </div>
      </div>
      <SiteFooter />
    </>
  );
}

async function PostContent({ slug }: { slug: string }) {
  // Runs at request time so future-dated posts stay hidden until publish day.
  await connection();
  const post = getPost(slug);
  if (!post || !isPublished(post)) notFound();
  const related = getRelated(slug, 3);

  return (
    <>
      <SiteNav />
      <BlogEngagement slug={slug} />
      <div className="page-hero">
        <div className="wrap">
          <div className="kicker">EV+ Blog</div>
          <h1>{post.h1}</h1>
          <div className="post-hero-meta">
            <span className="tag">{post.tag}</span>
            <span>{post.date}</span>
            <span>·</span>
            <span>EV+ Auto Repair, Sun Valley</span>
          </div>
        </div>
      </div>

      <section>
        <div className="wrap">
          <div className="article-body" style={{ maxWidth: 760 }}>
            {post.image && (
              <div
                role="img"
                aria-label={post.imageAlt || post.title}
                style={{
                  width: "100%",
                  aspectRatio: "16 / 9",
                  borderRadius: 12,
                  marginBottom: 32,
                  backgroundImage: `url('${post.image}')`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
            )}
            {post.body.map(renderBlock)}

            {post.videoUrl && (
              <InstagramEmbed key={post.videoUrl} url={post.videoUrl} />
            )}

            <a className="svc-link" href={post.serviceLink.href}>
              Related service: {post.serviceLink.label} →
            </a>
          </div>

          <div style={{ maxWidth: 760 }}>
            <div style={{ marginTop: 56 }}>
              <div className="kicker">FAQs</div>
              <h2>Common questions</h2>
            </div>
            <div className="faq">
              {post.faqs.map((f) => (
                <div className="faq-item" key={f.q}>
                  <h4>{f.q}</h4>
                  <p>{f.a}</p>
                </div>
              ))}
            </div>
          </div>

          <div style={{ marginTop: 72 }}>
            <div className="kicker">Keep reading</div>
            <h2>Related articles</h2>
            <div className="blog-grid">
              {related.map((r) => (
                <a className="post-card" key={r.slug} href={`/blog/${r.slug}`}>
                  <div className="tag">{r.tag}</div>
                  <h3>{r.h1}</h3>
                  <p>{r.excerpt}</p>
                  <div className="post-meta">{r.date} · EV+ Auto Repair</div>
                </a>
              ))}
            </div>
          </div>

          <div className="cta-band">
            <h2>Questions about your Tesla? Book a free inspection.</h2>
            <p className="lede" style={{ margin: "0 auto" }}>
              Call or text (818) 281-7757, or book online in under a minute.
            </p>
            <div className="hero-ctas">
              <a className="btn" href="/book?lane=service">Book free inspection</a>
              <a className="btn btn-ghost" href="tel:+18182817757">Call/text (818) 281-7757</a>
            </div>
          </div>
        </div>
      </section>
      <SiteFooter />
    </>
  );
}
