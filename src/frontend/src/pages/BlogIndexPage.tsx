import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BLOG_POSTS } from "@/data/constants";
import type { BlogPost } from "@/types";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Calendar, Clock, Mail } from "lucide-react";
import { useState } from "react";

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function FeaturedPostCard({ post }: { post: BlogPost }) {
  return (
    <Link
      to="/blog/$slug"
      params={{ slug: post.slug }}
      className="group block"
      data-ocid="blog-featured-post"
    >
      <div className="overflow-hidden rounded-2xl bg-card border border-border shadow-sm hover:shadow-lg transition-shadow duration-300">
        <div className="p-8 lg:p-10">
          <Badge className="w-fit mb-4 bg-ba-purple/10 text-ba-purple border-ba-purple/20 hover:bg-ba-purple/20">
            {post.category}
          </Badge>
          <h2 className="text-2xl lg:text-3xl font-bold text-foreground leading-tight mb-4 group-hover:text-ba-purple transition-colors duration-200">
            {post.title}
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6 line-clamp-3">
            {post.excerpt}
          </p>
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6">
            <span className="font-medium text-foreground">{post.author}</span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {formatDate(post.date)}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {post.readTime} min read
            </span>
          </div>
          <span className="inline-flex items-center gap-2 text-ba-purple font-semibold text-sm group-hover:gap-3 transition-all duration-200">
            Read post <ArrowRight className="w-4 h-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}

function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link
      to="/blog/$slug"
      params={{ slug: post.slug }}
      className="group block"
      data-ocid="blog-post-card"
    >
      <div className="h-full overflow-hidden rounded-xl bg-card border border-border ba-card-hover shadow-sm p-6">
        <Badge className="mb-3 bg-ba-purple/10 text-ba-purple border-ba-purple/20 hover:bg-ba-purple/20 text-xs">
          {post.category}
        </Badge>
        <h3 className="font-bold text-foreground text-lg leading-snug mb-2 group-hover:text-ba-purple transition-colors duration-200 line-clamp-2">
          {post.title}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-2">
          {post.excerpt}
        </p>
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="font-medium text-foreground/80">{post.author}</span>
          <span>·</span>
          <span className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {formatDate(post.date)}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {post.readTime}m
          </span>
        </div>
      </div>
    </Link>
  );
}

function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (email) setSubmitted(true);
  }

  return (
    <section className="py-20 px-6 bg-ba-purple/5">
      <div className="max-w-2xl mx-auto text-center">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-ba-purple/15 mb-6">
          <Mail className="w-5 h-5 text-ba-purple" />
        </div>
        <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
          Stay in the loop.
        </h2>
        <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
          New posts on ops, booking, and the business of live entertainment. No
          noise, just signal.
        </p>
        {submitted ? (
          <div className="inline-flex items-center gap-2 bg-ba-purple/10 text-ba-purple px-6 py-3 rounded-full font-medium">
            ✓ You're in — thanks for subscribing.
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            data-ocid="newsletter-form"
          >
            <Input
              type="email"
              placeholder="Your work email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 bg-background border-border focus:border-ba-purple"
              data-ocid="newsletter-email-input"
            />
            <Button
              type="submit"
              className="ba-gradient text-white font-semibold px-6 whitespace-nowrap hover:opacity-90 transition-opacity"
              data-ocid="newsletter-subscribe-btn"
            >
              Subscribe
            </Button>
          </form>
        )}
      </div>
    </section>
  );
}

export function BlogIndexPage() {
  const [featuredPost, ...gridPosts] = BLOG_POSTS;

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden py-20 px-6 ba-hero-bg">
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <p className="text-ba-lavender text-sm font-semibold uppercase tracking-widest mb-4">
            The Booking Agent Blog
          </p>
          <h1 className="text-4xl lg:text-6xl font-bold text-ba-offwhite leading-tight mb-6">
            Insight for the people
            <br />
            <span className="ba-gradient-text">who run the show.</span>
          </h1>
          <p className="text-ba-gray text-lg lg:text-xl leading-relaxed max-w-2xl mx-auto">
            Operations tips, industry trends, and product news — written by
            people who've worked live events.
          </p>
        </div>
      </section>

      {/* Featured Post */}
      <section className="bg-background py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground px-2">
              Featured
            </span>
            <div className="h-px flex-1 bg-border" />
          </div>
          <FeaturedPostCard post={featuredPost} />
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-16 px-6 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground px-2">
              All Posts
            </span>
            <div className="h-px flex-1 bg-border" />
          </div>
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            data-ocid="blog-grid"
          >
            {gridPosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <NewsletterSection />
    </div>
  );
}
