import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { services } from '@/lib/db';
import { Button } from '@/components/ui/button';
import { JsonLd } from '@/components/shared/json-ld';
import { FaqAccordion } from '@/components/shared/faq-accordion';
import * as Icons from 'lucide-react';
import { TreatmentIcon } from '@/components/shared/treatment-icon';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};

  return {
    title: `${service.title} | Fiji Dental Care Hosur`,
    description: service.overview,
    alternates: {
      canonical: `https://fijidentalcare.in/services/${service.slug}`,
    }
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const breadcrumbData = {
    items: [
      { name: "Home", url: "https://fijidentalcare.in" },
      { name: "Services", url: "https://fijidentalcare.in/services" },
      { name: service.title, url: `https://fijidentalcare.in/services/${service.slug}` }
    ]
  };

  const faqSchemaData = {
    faqs: service.faqs
  };

  return (
    <>
      <JsonLd type="BreadcrumbList" data={breadcrumbData} />
      <JsonLd type="FAQPage" data={faqSchemaData} />

      <article className="bg-[#FFF8F0] dark:bg-[#1A120B] min-h-screen font-sans text-foreground relative overflow-hidden">
        
        {/* Soft Background Gradients */}
        <div className="absolute top-0 right-0 w-[50%] aspect-square rounded-full bg-[radial-gradient(ellipse_at_center,rgba(201,166,107,0.06),transparent_60%)] pointer-events-none" />
        <div className="absolute top-[40%] left-[-20%] w-[60%] aspect-square rounded-full bg-[radial-gradient(ellipse_at_center,rgba(74,52,40,0.05),transparent_60%)] pointer-events-none" />

        {/* 1. Hero Banner */}
        <section className="py-20 md:py-32 bg-[#F8F3EB]/50 dark:bg-[#2D2118]/15 border-b border-border relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
              
              {/* Hero Left Column */}
              <div className="lg:col-span-7 space-y-6 text-left">
                <span className="text-[10px] font-bold tracking-widest text-accent uppercase bg-accent/15 px-3.5 py-1.5 rounded-full border border-accent/20 inline-block font-sans">
                  Specialist Treatment
                </span>
                
                <div className="w-12 h-12 rounded-2xl bg-accent/10 border border-accent/25 flex items-center justify-center text-accent">
                  <TreatmentIcon slug={service.slug} className="w-6 h-6" />
                </div>

                <h1 className="text-4xl md:text-6xl font-extrabold text-foreground font-serif leading-tight tracking-tight">
                  {service.title}
                </h1>

                <p className="text-sm md:text-base text-muted-foreground leading-relaxed max-w-xl">
                  {service.overview}
                </p>

                <div className="pt-2">
                  <Link href="/appointment">
                    <Button variant="premium" className="bg-[#4A3428] text-[#FFF8F0] dark:bg-[#FFF8F0] dark:text-[#4A3428] border border-[#C9A66B]/30 hover:bg-[#6B4F3F] hover:text-white font-bold shadow-xl shadow-black/10 px-8 py-6 rounded-2xl btn-magnetic transition-all duration-300">
                      Book a Consultation
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Hero Right Column (Main Hero Image) */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="w-full max-w-md aspect-[4/3] rounded-3xl overflow-hidden relative shadow-2xl border border-accent/25 bg-[#F8F3EB] dark:bg-[#2D2118] p-[1px] group">
                  <div className="absolute inset-0 w-full h-full rounded-[23px] overflow-hidden">
                    <Image 
                      src={service.heroImage} 
                      alt={service.title} 
                      fill
                      sizes="(max-w-768px) 100vw, 450px"
                      className="object-cover transition-transform duration-700 group-hover:scale-103"
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* 2. Overview Section */}
        <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center border-b border-border/40">
          <div className="space-y-4">
            <span className="text-[10px] font-bold tracking-widest text-accent uppercase">
              Overview
            </span>
            <blockquote className="text-lg md:text-2xl font-serif text-[#6B4F3F] dark:text-[#E7D8C9] leading-relaxed italic max-w-3xl mx-auto">
              "{service.overview}"
            </blockquote>
          </div>
        </section>

        {/* 3. Body Content (Treatment Details) */}
        <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-border/40">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Body Text */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-[10px] font-bold tracking-widest text-accent uppercase bg-accent/10 px-3 py-1 rounded-full inline-block font-sans">
                Body Content
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-foreground font-serif">
                Procedural & Clinical Details
              </h2>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-sans">
                {service.bodyCopy}
              </p>
            </div>

            {/* Body Image */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-md aspect-[4/3] rounded-3xl overflow-hidden relative shadow-xl border border-border bg-[#F8F3EB] dark:bg-[#2D2118] p-[1px] group">
                <div className="absolute inset-0 w-full h-full rounded-[23px] overflow-hidden">
                  <Image 
                    src={service.bodyImage} 
                    alt="Procedure detail" 
                    fill
                    sizes="(max-w-768px) 100vw, 400px"
                    className="object-cover transition-transform duration-700 group-hover:scale-103"
                  />
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* 4. What We Offer */}
        <section className="py-20 bg-[#F8F3EB]/40 dark:bg-[#2D2118]/10 border-b border-border/40 relative">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16 space-y-3">
              <span className="text-[10px] font-bold tracking-widest text-accent uppercase">
                What We Offer
              </span>
              <h2 className="text-3xl font-extrabold text-foreground font-serif">
                Specific Inclusions
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto font-sans">
              {service.whatWeOffer.map((offer, idx) => (
                <div 
                  key={idx}
                  className="p-5 rounded-2xl border border-border bg-[#FFF8F0]/90 dark:bg-[#2D2118]/25 flex items-start gap-4 hover:border-accent/30 transition-all duration-300 shadow-sm"
                >
                  <div className="w-8 h-8 rounded-xl bg-accent/10 border border-accent/25 flex items-center justify-center text-accent shrink-0">
                    <Icons.Check className="w-4 h-4" />
                  </div>
                  <p className="text-xs md:text-sm font-bold text-foreground leading-relaxed pt-1">{offer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Who It's For */}
        <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-border/40">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Who Image (Left Side) */}
            <div className="lg:col-span-5 flex justify-center order-last lg:order-first">
              <div className="w-full max-w-md aspect-[4/3] rounded-3xl overflow-hidden relative shadow-xl border border-border bg-[#F8F3EB] dark:bg-[#2D2118] p-[1px] group">
                <div className="absolute inset-0 w-full h-full rounded-[23px] overflow-hidden">
                  <Image 
                    src={service.whoItsForImage} 
                    alt="Treatment candidates" 
                    fill
                    sizes="(max-w-768px) 100vw, 400px"
                    className="object-cover transition-transform duration-700 group-hover:scale-103"
                  />
                </div>
              </div>
            </div>

            {/* Who Text (Right Side) */}
            <div className="lg:col-span-7 p-8 md:p-10 rounded-[32px] border border-border bg-[#F8F3EB]/50 dark:bg-[#2D2118]/25 space-y-4 relative overflow-hidden shadow-sm">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-2xl pointer-events-none" />
              
              <span className="text-[10px] font-bold tracking-widest text-accent uppercase bg-accent/10 px-3 py-1 rounded-full inline-block font-sans">
                Who It's For
              </span>
              <h3 className="text-2xl font-bold text-foreground font-serif">Who It's For</h3>
              <p className="text-sm text-muted-foreground leading-relaxed font-sans">
                {service.whoItsFor}
              </p>
            </div>

          </div>
        </section>

        {/* 6. Why Choose Fiji Dental Care */}
        <section className="py-20 bg-[#F8F3EB]/40 dark:bg-[#2D2118]/10 border-b border-border/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
              
              {/* Why Text */}
              <div className="lg:col-span-7 p-8 md:p-10 rounded-[32px] border border-accent/25 bg-[#F8F3EB]/70 dark:bg-[#2D2118]/20 space-y-4 relative overflow-hidden shadow-sm">
                <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-accent/50 via-accent to-accent/50" />
                
                <span className="text-[10px] font-bold tracking-widest text-accent uppercase bg-accent/10 px-3 py-1 rounded-full inline-block font-sans">
                  Why Choose Fiji Dental Care
                </span>
                <h3 className="text-2xl font-bold text-foreground font-serif flex items-center gap-2">
                  <Icons.Award className="w-5 h-5 text-accent" />
                  <span>Why Choose Fiji Dental Care</span>
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed font-sans">
                  {service.whyChooseUs}
                </p>
              </div>

              {/* Why Image */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="w-full max-w-md aspect-[4/3] rounded-3xl overflow-hidden relative shadow-xl border border-border bg-[#F8F3EB] dark:bg-[#2D2118] p-[1px] group">
                  <div className="absolute inset-0 w-full h-full rounded-[23px] overflow-hidden">
                    <Image 
                      src={service.whyChooseImage} 
                      alt="Our clinical standard" 
                      fill
                      sizes="(max-w-768px) 100vw, 400px"
                      className="object-cover transition-transform duration-700 group-hover:scale-103"
                    />
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* 7. FAQ Accordion */}
        <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-3">
            <span className="text-[10px] font-bold tracking-widest text-accent uppercase">
              FAQ Accordion
            </span>
            <h2 className="text-3xl font-extrabold text-foreground font-serif">
              Frequently Asked Questions
            </h2>
          </div>

          <FaqAccordion faqs={service.faqs} />
        </section>

        {/* 8. Closing CTA */}
        <section className="py-20 bg-[#2D2118] text-white border-t border-[#4A3428] relative overflow-hidden text-center">
          <div className="absolute inset-0 bg-[radial-gradient(rgba(201,166,107,0.06)_1px,transparent_1px)] bg-[size:2.5rem_2.5rem] pointer-events-none" />
          
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
            <h2 className="text-3xl md:text-5xl font-extrabold font-serif leading-tight">
              Not Sure Which Treatment You Need?
            </h2>
            <p className="text-sm md:text-base text-[#E7D8C9]/70 max-w-xl mx-auto font-sans leading-relaxed">
              Book a consultation with Dr. Ajila Theresita, and we'll help you find the right treatment plan for your smile.
            </p>
            <div className="pt-4 font-sans">
              <Link href="/appointment">
                <Button className="bg-accent hover:bg-accent/90 text-primary-foreground font-bold btn-magnetic shadow-lg shadow-accent/20 px-8 py-6 rounded-2xl transition-all duration-300">
                  Book a Consultation
                </Button>
              </Link>
            </div>
          </div>
        </section>

      </article>
    </>
  );
}
export const dynamic = 'force-static';
export const dynamicParams = false;
