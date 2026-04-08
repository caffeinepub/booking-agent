import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useGetStartedModal } from "@/contexts/GetStartedModalContext";
import { BLOG_POSTS } from "@/data/constants";
import type { BlogPost } from "@/types";
import { Link, useParams } from "@tanstack/react-router";
import { ArrowLeft, Calendar, ChevronRight, Clock } from "lucide-react";

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("");
}

function RelatedPostCard({ post }: { post: BlogPost }) {
  return (
    <Link
      to="/blog/$slug"
      params={{ slug: post.slug }}
      className="group block"
      data-ocid="related-post-card"
    >
      <div className="flex gap-3 p-3 rounded-xl hover:bg-muted/50 transition-colors duration-200">
        <div className="min-w-0">
          <Badge className="mb-1 text-xs bg-ba-purple/10 text-ba-purple border-ba-purple/20 px-1.5 py-0">
            {post.category}
          </Badge>
          <p className="text-sm font-semibold text-foreground leading-snug line-clamp-2 group-hover:text-ba-purple transition-colors duration-200">
            {post.title}
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            {post.readTime} min read
          </p>
        </div>
      </div>
    </Link>
  );
}

function SidebarCTA() {
  const { open } = useGetStartedModal();
  return (
    <div
      className="rounded-2xl p-6 ba-gradient text-white text-center"
      data-ocid="sidebar-cta-card"
    >
      <h3 className="font-bold text-xl mb-2">Ready to run a tighter show?</h3>
      <p className="text-white/80 text-sm leading-relaxed mb-5">
        Booking Agent brings your entire operation into one place — calendar,
        offers, settlements, and more.
      </p>
      <Button
        type="button"
        onClick={open}
        className="w-full bg-white text-ba-purple font-bold hover:bg-white/90 transition-colors"
        data-ocid="sidebar-get-started-btn"
      >
        Get Started Free
      </Button>
    </div>
  );
}

function AuthorBio({
  author,
  authorRole,
}: { author: string; authorRole: string }) {
  return (
    <div className="border-t border-border mt-12 pt-10">
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-full ba-gradient flex items-center justify-center text-white font-bold text-lg shrink-0">
          {getInitials(author)}
        </div>
        <div>
          <p className="font-bold text-foreground">{author}</p>
          <p className="text-muted-foreground text-sm">
            {authorRole}, Booking Agent
          </p>
        </div>
      </div>
      <p className="text-muted-foreground text-sm leading-relaxed mt-4">
        Part of the team at Booking Agent, writing about what we see working
        across thousands of venues, promoters, and agencies on the platform.
      </p>
    </div>
  );
}

export function BlogPostPage() {
  const params = useParams({ strict: false });
  const slug = params.slug as string | undefined;
  const { open } = useGetStartedModal();

  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div
        className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6"
        data-ocid="blog-post-not-found"
      >
        <p className="text-6xl font-bold text-ba-purple mb-4">404</p>
        <h1 className="text-2xl font-bold text-foreground mb-2">
          Post not found
        </h1>
        <p className="text-muted-foreground mb-8">
          This article may have moved or been removed.
        </p>
        <Link to="/blog">
          <Button type="button" className="ba-gradient text-white">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Blog
          </Button>
        </Link>
      </div>
    );
  }

  const relatedPosts = BLOG_POSTS.filter(
    (p) => p.slug !== post.slug && p.category === post.category,
  ).slice(0, 3);

  const sidebarPosts =
    relatedPosts.length > 0
      ? relatedPosts
      : BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <div className="min-h-screen">
      {/* Dark Hero Bar */}
      <section
        className="relative overflow-hidden py-16 px-6 ba-hero-bg"
        data-ocid="blog-post-hero"
      >
        <div className="relative z-10 max-w-6xl mx-auto">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-ba-gray hover:text-ba-lavender text-sm mb-8 transition-colors duration-200"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-4">
              <Badge className="bg-ba-purple/20 text-ba-lavender border-ba-purple/30">
                {post.category}
              </Badge>
              <ChevronRight className="w-3 h-3 text-ba-gray" />
              <span className="text-ba-gray text-sm">
                {post.readTime} min read
              </span>
            </div>
            <h1 className="text-3xl lg:text-5xl font-bold text-ba-offwhite leading-tight mb-6">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-sm text-ba-gray">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full ba-gradient flex items-center justify-center text-white font-bold text-xs">
                  {getInitials(post.author)}
                </div>
                <span className="font-medium text-ba-offwhite">
                  {post.author}
                </span>
                <span className="text-ba-gray/60">·</span>
                <span>{post.authorRole}</span>
              </div>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                {formatDate(post.date)}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                {post.readTime} min read
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Content + Sidebar */}
      <section className="bg-background py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Main Content */}
            <article
              className="lg:w-[70%] min-w-0"
              data-ocid="blog-post-content"
            >
              {/* Post Body */}
              <div
                className="prose prose-lg max-w-none text-foreground prose-headings:text-foreground prose-p:text-foreground/85 prose-p:leading-relaxed prose-strong:text-foreground"
                // biome-ignore lint/security/noDangerouslySetInnerHtml: blog content is internal trusted data
                dangerouslySetInnerHTML={{ __html: post.content }}
              />

              {/* Author Bio */}
              <AuthorBio author={post.author} authorRole={post.authorRole} />

              {/* Mobile CTA */}
              <div className="lg:hidden mt-10">
                <div className="rounded-2xl p-6 ba-gradient text-white text-center">
                  <h3 className="font-bold text-xl mb-2">Ready to try it?</h3>
                  <p className="text-white/80 text-sm mb-4">
                    See how Booking Agent fits your operation.
                  </p>
                  <Button
                    type="button"
                    onClick={open}
                    className="w-full bg-white text-ba-purple font-bold hover:bg-white/90"
                    data-ocid="mobile-get-started-btn"
                  >
                    Get Started Free
                  </Button>
                </div>
              </div>
            </article>

            {/* Sidebar */}
            <aside
              className="hidden lg:block lg:w-[30%]"
              data-ocid="blog-post-sidebar"
            >
              <div className="sticky top-24 space-y-6">
                {sidebarPosts.length > 0 && (
                  <div className="rounded-2xl bg-card border border-border p-5">
                    <h3 className="font-bold text-foreground text-sm uppercase tracking-wider mb-4">
                      Related Posts
                    </h3>
                    <div className="space-y-1">
                      {sidebarPosts.map((related) => (
                        <RelatedPostCard key={related.slug} post={related} />
                      ))}
                    </div>
                    <div className="mt-4 pt-4 border-t border-border">
                      <Link
                        to="/blog"
                        className="text-ba-purple text-sm font-semibold hover:text-ba-lavender transition-colors flex items-center gap-1"
                      >
                        View all posts <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                )}
                <SidebarCTA />
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
