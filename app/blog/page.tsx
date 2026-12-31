import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { prisma } from '@/lib/db';
import { SectionHeader } from '@/components/shared/section-header';
import { Calendar, User, ArrowRight, BookOpen, Bookmark } from 'lucide-react';
import { pageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Clinical Blog & Patient Guide",
    description:
      "Read the latest dental health tips, specialist insights, and clinical guides from Dr. Ajila Theresita MDS, covering dental implants, smile designs, and family care.",
    path: '/blog',
  }),
};

export default async function PublicBlogPage() {
  const now = new Date();

  // Fetch posts from Prisma: only Published, or Scheduled where release date is now due
  const posts = await prisma.blogPost.findMany({
    where: {
      OR: [
        { status: 'Published' },
        { 
          status: 'Scheduled', 
          publishedAt: { lte: now } 
        }
      ]
    },
    orderBy: {
      publishedAt: 'desc',
    },
    include: {
      category: true,
    },
  });

  const formatDate = (date: Date | null) => {
    if (!date) return '';
    return date.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  // Extract featured post
  const featuredPost = posts.find(p => p.featured === true);
  // Exclude featured post from the grid list to prevent redundancy
  const gridPosts = featuredPost 
    ? posts.filter(p => p.id !== featuredPost.id) 
    : posts;

  return (
    <article className="bg-[#3A2519] dark:bg-[#2B1A12] min-h-screen pt-16 md:pt-24 font-sans text-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <SectionHeader as="h1"
          title="Clinical Blog & Insights"
          subtitle="Specialist Dental Guide"
          description="Read through clinical breakdowns and guide articles compiled by our MDS dental specialists to help you make informed decisions about your oral care."
          align="center"
        />
        </div>
        <div className="tone-light border-t border-border/40 pt-14 pb-20 md:pt-20 md:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">


        {/* Featured Post Spotlight Banner */}
        {featuredPost && (
          <div className="group rounded-[32px] bg-[#4A3021]/60 border border-[#E0B96F]/20 overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-6 hover:shadow-2xl transition-all duration-300 backdrop-blur-sm mb-16">
            <div className="relative aspect-[16/10] lg:aspect-auto lg:col-span-7 min-h-[320px] bg-secondary/15">
              <Image
                src={featuredPost.featuredImage}
                alt={featuredPost.imageAltText || featuredPost.title}
                fill
                sizes="(max-width: 1023px) 100vw, 60vw"
                className="object-cover object-[50%_68%] transition-transform duration-700 group-hover:scale-101"
                priority
              />
              <span className="absolute top-6 left-6 bg-[#4A3021] text-accent text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full border border-accent/25 shadow-md flex items-center gap-1.5">
                <Bookmark className="w-3 h-3 text-accent fill-accent/30" /> Featured • {featuredPost.category?.name || featuredPost.categoryName || 'General Dentistry'}
              </span>
            </div>
            
            <div className="p-6 md:p-8 lg:col-span-5 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-[10px] text-muted-foreground font-semibold uppercase tracking-wider">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-accent" /> {formatDate(featuredPost.publishedAt)}
                  </span>
                  <span className="flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-accent" /> {featuredPost.author}
                  </span>
                </div>
                
                <h2 className="text-2xl md:text-3xl font-bold font-serif text-[#D6AD63] dark:text-[#DCC7AC] leading-tight group-hover:text-accent transition-colors">
                  <Link href={`/blog/${featuredPost.slug}`}>
                    {featuredPost.title}
                  </Link>
                </h2>
                
                <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                  {featuredPost.excerpt}
                </p>
              </div>
              
              <div className="pt-6 border-t border-border/60">
                <Link 
                  href={`/blog/${featuredPost.slug}`} 
                  className="text-xs font-bold text-accent hover:text-[#D6AD63] dark:hover:text-[#FFF8ED] flex items-center gap-1.5 uppercase tracking-wider transition-colors"
                >
                  Read Featured Article <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Blog Post Grid */}
        {gridPosts.length === 0 && !featuredPost ? (
          <div className="text-center py-20 max-w-md mx-auto space-y-4">
            <div className="w-16 h-16 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mx-auto">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold font-serif text-foreground">No Articles Published</h3>
            <p className="text-xs text-muted-foreground">
              We are currently compiling clinical guides. Please check back later for updates.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {gridPosts.map((post) => (
              <div 
                key={post.id} 
                className="group rounded-[32px] bg-[#4A3021]/60 border border-[#E0B96F]/20 overflow-hidden flex flex-col justify-between hover:shadow-xl transition-all duration-300 backdrop-blur-sm"
              >
                {/* Featured Image Container */}
                <div className="relative aspect-[16/10] overflow-hidden bg-secondary/15">
                  <Image
                    src={post.featuredImage}
                    alt={post.imageAltText || post.title}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 33vw"
                    className="object-cover object-[50%_68%] transition-transform duration-500 group-hover:scale-103"
                  />
                  <span className="absolute top-4 left-4 bg-[#4A3021] text-accent text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full border border-accent/25">
                    {post.category?.name || post.categoryName || 'General Dentistry'}
                  </span>
                </div>

                {/* Card Info Content */}
                <div className="p-6 flex-grow flex flex-col justify-between space-y-5">
                  
                  <div className="space-y-3">
                    {/* Metadata indicators */}
                    <div className="flex items-center gap-4 text-[10px] text-muted-foreground font-semibold uppercase tracking-wider">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-accent" /> {formatDate(post.publishedAt)}
                      </span>
                      <span className="flex items-center gap-1">
                        <User className="w-3 h-3 text-accent" /> {post.author}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold font-serif text-[#D6AD63] dark:text-[#DCC7AC] leading-tight group-hover:text-accent transition-colors">
                      <Link href={`/blog/${post.slug}`}>
                        {post.title}
                      </Link>
                    </h3>

                    <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>

                  {/* CTA link */}
                  <div className="pt-4 border-t border-border/60">
                    <Link 
                      href={`/blog/${post.slug}`} 
                      className="text-xs font-bold text-accent hover:text-[#D6AD63] dark:hover:text-[#FFF8ED] flex items-center gap-1.5 uppercase tracking-wider transition-colors"
                    >
                      Read Full Article <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>

                </div>

              </div>
            ))}
          </div>
        )}

      </div>
    </div>
    </article>
  );
}
