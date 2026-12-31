import React from 'react';
import { Metadata } from 'next';
import { pageMetadata, SITE_URL } from '@/lib/seo';
import { JsonLd } from '@/components/shared/json-ld';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/db';
import { Calendar, User, ArrowLeft, BookOpen, Clock } from 'lucide-react';

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({
    where: { slug },
    include: {
      category: true,
    },
  });

  if (!post) return {};

  const isScheduledDue = post.status === 'Scheduled' && post.publishedAt && new Date(post.publishedAt) <= new Date();
  if (post.status !== 'Published' && !isScheduledDue) {
    return {};
  }

  // An SEO title that already names the clinic is used as-is; otherwise the brand template is added.
  const seoTitle = post.seoTitle?.trim();
  const hasBrand = !!seoTitle && /fiji dental/i.test(seoTitle);

  return pageMetadata({
    title: seoTitle || post.title,
    absoluteTitle: hasBrand,
    description: post.seoDescription || post.excerpt,
    path: `/blog/${post.slug}`,
    type: 'article',
    image: post.featuredImage ? { url: post.featuredImage, alt: post.imageAltText || post.title } : null,
  });
}

export default async function BlogPostDetailPage({ params }: Props) {
  const { slug } = await params;

  // 1. Fetch current blog post details
  const post = await prisma.blogPost.findUnique({
    where: { slug },
    include: {
      category: true,
    },
  });

  // Verify existence and status gating
  if (!post) {
    notFound();
  }

  const isScheduledDue = post.status === 'Scheduled' && post.publishedAt && new Date(post.publishedAt) <= new Date();
  if (post.status !== 'Published' && !isScheduledDue) {
    notFound();
  }

  // 2. Fetch latest 3 other published articles for side rail
  const latestArticles = await prisma.blogPost.findMany({
    where: {
      OR: [
        { status: 'Published' },
        { 
          status: 'Scheduled', 
          publishedAt: { lte: new Date() } 
        }
      ],
      id: { not: post.id },
    },
    orderBy: {
      publishedAt: 'desc',
    },
    include: {
      category: true,
    },
    take: 3,
  });

  const formatDate = (date: Date | null) => {
    if (!date) return '';
    return date.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  // Dynamically calculate reading time
  const wordCount = post.content.split(/\s+/).length;
  const readingTime = Math.max(1, Math.ceil(wordCount / 200));

  // Convert raw text content paragraphs into HTML elements safely (Markdown-lite)
  const renderContent = (content: string) => {
    return content.split('\n\n').map((paragraph, index) => {
      const trimmed = paragraph.trim();
      if (!trimmed) return null;

      // Handle Markdown headers
      if (trimmed.startsWith('# ')) {
        return <h2 key={index} className="text-2xl font-bold font-serif text-[#D6AD63] dark:text-[#DCC7AC] mt-8 mb-4">{trimmed.replace('# ', '')}</h2>;
      }
      if (trimmed.startsWith('## ')) {
        return <h3 key={index} className="text-xl font-bold font-serif text-[#D6AD63] dark:text-[#DCC7AC] mt-6 mb-3">{trimmed.replace('## ', '')}</h3>;
      }

      // Handle bullet lists
      if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
        const listItems = trimmed.split('\n').map(item => item.replace(/^[-*]\s+/, ''));
        return (
          <ul key={index} className="list-disc pl-5 my-4 space-y-1.5 text-sm text-muted-foreground leading-relaxed">
            {listItems.map((li, i) => <li key={i}>{li}</li>)}
          </ul>
        );
      }

      // Handle blockquotes / callouts
      if (trimmed.startsWith('> ')) {
        const quoteText = trimmed.split('\n').map(line => line.replace(/^>\s*/, '')).join('\n');
        return (
          <div key={index} className="pl-4 border-l-4 border-accent bg-[#4A3021]/80 dark:bg-[#2B1A12]/35 py-3 px-4 rounded-r-xl my-4 text-sm font-medium italic text-[#D6AD63] dark:text-[#DCC7AC] whitespace-pre-line">
            {quoteText}
          </div>
        );
      }

      // Handle Markdown images
      if (trimmed.startsWith('![') && trimmed.endsWith(')')) {
        const match = trimmed.match(/^!\[(.*?)\]\((.*?)\)$/);
        if (match) {
          const alt = match[1];
          const url = match[2];
          return (
            <div key={index} className="my-6 rounded-2xl overflow-hidden bg-secondary/15">
              <img src={url} alt={alt} className="w-full max-h-[400px] object-cover" />
              {alt && <p className="text-xs text-center text-muted-foreground mt-2 italic font-sans">{alt}</p>}
            </div>
          );
        }
      }

      return (
        <p key={index} className="text-sm text-muted-foreground leading-relaxed mb-5 whitespace-pre-line">
          {trimmed}
        </p>
      );
    });
  };

  const postUrl = `${SITE_URL}/blog/${post.slug}`;
  const absolute = (src: string) => (src.startsWith('http') ? src : `${SITE_URL}${encodeURI(src)}`);
  const blogPostingData = {
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.seoDescription || post.excerpt,
    image: absolute(post.featuredImage),
    author: { '@type': 'Person', name: post.author },
    publisher: { '@type': 'Organization', name: 'Fiji Dental Care', logo: { '@type': 'ImageObject', url: `${SITE_URL}/images/fiji_logo.webp` } },
    datePublished: (post.publishedAt ?? post.createdAt).toISOString(),
    dateModified: post.updatedAt.toISOString(),
    mainEntityOfPage: postUrl,
  };
  const breadcrumbData = {
    items: [
      { name: 'Home', url: SITE_URL },
      { name: 'Blog', url: `${SITE_URL}/blog` },
      { name: post.title, url: postUrl },
    ],
  };

  return (
    <article className="bg-[#3A2519] dark:bg-[#2B1A12] min-h-screen py-16 md:py-24 font-sans text-foreground">
      <JsonLd type="BlogPosting" data={blogPostingData} />
      <JsonLd type="BreadcrumbList" data={breadcrumbData} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation Back */}
        <Link 
          href="/blog" 
          className="text-xs font-bold text-accent hover:underline flex items-center gap-1.5 uppercase tracking-wider mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Clinical Blog
        </Link>

        {/* Dynamic Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left/Center: Main Article Body */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Header info */}
            <div className="space-y-4">
              <span className="text-[10px] font-bold tracking-[0.2em] text-accent uppercase">
                {post.category?.name || post.categoryName || 'General Dentistry'}
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-serif text-[#D6AD63] dark:text-[#DCC7AC] leading-tight">
                {post.title}
              </h1>
              
              <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground font-semibold pt-2 border-b border-border/80 pb-4 uppercase tracking-wider">
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4 text-accent" /> {formatDate(post.publishedAt)}
                </span>
                <span className="flex items-center gap-1">
                  <User className="w-4 h-4 text-accent" /> Published by {post.author}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4 text-accent" /> {readingTime} Min Read
                </span>
              </div>
            </div>

            {/* Featured Image */}
            <div className="relative aspect-[16/9] w-full rounded-[32px] overflow-hidden border border-border shadow-md bg-secondary/10">
              <Image
                src={post.featuredImage}
                alt={post.imageAltText || post.title}
                fill
                sizes="(min-width: 1280px) 820px, (min-width: 1024px) 66vw, 100vw"
                className="object-cover object-[50%_68%]"
                priority
              />
            </div>

            {/* Article Text Content */}
            <div className="prose prose-slate max-w-none dark:prose-invert">
              {renderContent(post.content)}
            </div>

          </div>

          {/* Right Rail: Latest Guides Column */}
          <div className="lg:col-span-4 space-y-8 lg:sticky lg:top-24">
            
            <div className="bg-[#4A3021]/70 dark:bg-[#2B1A12]/35 p-6 rounded-3xl border border-border dark:border-white/5 space-y-6">
              
              <div className="space-y-1 border-b border-border/80 pb-3">
                <h3 className="font-serif text-lg font-bold text-[#D6AD63] dark:text-[#DCC7AC] flex items-center gap-2">
                  <BookOpen className="w-4.5 h-4.5 text-accent" /> Latest Guides
                </h3>
                <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">Other clinical publications</p>
              </div>

              {latestArticles.length === 0 ? (
                <p className="text-xs text-muted-foreground italic">No other published articles found.</p>
              ) : (
                <div className="space-y-5">
                  {latestArticles.map((article) => (
                    <div key={article.id} className="space-y-2 group">
                      <span className="text-[9px] font-bold tracking-widest text-accent uppercase">
                        {article.category?.name || article.categoryName || 'General Dentistry'}
                      </span>
                      <h4 className="text-sm font-bold font-serif leading-snug group-hover:text-accent transition-colors">
                        <Link href={`/blog/${article.slug}`}>
                          {article.title}
                        </Link>
                      </h4>
                      <p className="text-[10px] text-muted-foreground font-mono">{formatDate(article.publishedAt)}</p>
                    </div>
                  ))}
                </div>
              )}

            </div>

          </div>

        </div>

      </div>
    </article>
  );
}
