"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { JsonLd } from '@/components/shared/json-ld';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, ChevronDown, Award, DollarSign, Users, FileText, PhoneCall, Info, User, Heart, Sparkles } from 'lucide-react';
import { useCmsContent } from '@/hooks/use-cms-content';

const fallbackMembership = {
  title: 'Quality Dental Care, Made Affordable and Predictable',
  subtitle: 'Membership Plans',
  description: 'At Fiji Dental Care, we believe consistent dental care shouldn\'t come with financial surprises. Our membership plans are designed to make routine and advanced treatments more affordable — with transparent, tiered benefits for individuals, families, and seniors.'
};

export default function MembershipPlansPage() {
  const content = useCmsContent('membership', fallbackMembership);
  const [activeFaqIdx, setActiveFaqIdx] = useState<number | null>(null);

  const breadcrumbData = {
    items: [
      { name: "Home", url: "https://fijidentalcare.in" },
      { name: "Membership Plans", url: "https://fijidentalcare.in/membership-plans" }
    ]
  };

  const whyJoinBenefits = [
    {
      title: 'Save on Every Visit',
      desc: 'Tiered discounts of 10–20% on treatments, based on your plan',
      icon: DollarSign
    },
    {
      title: 'Encourages Preventive Care',
      desc: 'Built-in routine check-ups and cleanings so problems are caught early',
      icon: ShieldCheck
    },
    {
      title: 'Plans for Every Life Stage',
      desc: 'Individual, Family, and Senior categories to match your needs',
      icon: Users
    },
    {
      title: 'Predictable Dental Costs',
      desc: 'Know what you\'re saving before you need treatment',
      icon: Award
    }
  ];

  const categories = [
    {
      name: "Individual Plan",
      desc: "Designed for single adults who want consistent, affordable dental care — covering routine visits with discounts on additional treatments as needed.",
      icon: User
    },
    {
      name: "Family Plan",
      desc: "Covers multiple family members under a single membership, making it easier to keep everyone — from young children to parents — on track with regular dental care, at a better combined value than individual memberships.",
      icon: Users
    },
    {
      name: "Senior Plan",
      desc: "Tailored for older adults, with an emphasis on treatments commonly needed later in life — such as dentures, crowns, and gum care — alongside routine preventive visits.",
      icon: Heart
    }
  ];

  const tiers = [
    {
      name: "Basic",
      discount: "10%",
      bestFor: "Patients who want essential preventive care with modest savings",
      icon: ShieldCheck
    },
    {
      name: "Standard",
      discount: "15%",
      bestFor: "Patients who visit regularly and want broader treatment coverage",
      icon: Award,
      popular: true
    },
    {
      name: "Premium",
      discount: "20%",
      bestFor: "Patients seeking maximum savings, including on advanced treatments like implants and cosmetic work",
      icon: Sparkles
    }
  ];

  const individualTable = {
    headers: ["Benefit Inclusions", "Basic", "Standard", "Premium"],
    rows: [
      ["Annual Fee", "₹2,999", "₹4,999", "₹7,999"],
      ["Discount on Other Treatments", "10%", "15%", "20%"],
      ["Free Consultations/Year", "2", "2", "2"],
      ["Free Cleanings/Year", "2", "2", "2"],
      ["Priority Appointment Scheduling", "—", "✓", "✓"],
      ["Complimentary Digital X-ray (1/year)", "—", "—", "✓"]
    ]
  };

  const familyTable = {
    headers: ["Benefit Inclusions", "Basic", "Standard", "Premium"],
    rows: [
      ["Annual Fee", "₹8,999", "₹13,999", "₹19,999"],
      ["Discount on Other Treatments", "10%", "15%", "20%"],
      ["Free Consultations/Year", "2 per member", "2 per member", "2 per member"],
      ["Free Cleanings/Year", "2 per member", "2 per member", "2 per member"],
      ["Family Members Covered", "4", "4", "4"],
      ["Priority Appointment Scheduling", "—", "✓", "✓"],
      ["Complimentary Digital X-ray (1/year, per member)", "—", "—", "✓"]
    ]
  };

  const seniorTable = {
    headers: ["Benefit Inclusions", "Basic", "Standard", "Premium"],
    rows: [
      ["Annual Fee", "₹3,499", "₹5,499", "₹8,499"],
      ["Discount on Other Treatments", "10%", "15%", "20%"],
      ["Free Consultations/Year", "2", "2", "2"],
      ["Free Cleanings/Year", "2", "2", "2"],
      ["Priority Appointment Scheduling", "✓", "✓", "✓"],
      ["Complimentary Digital X-ray (1/year)", "—", "—", "✓"],
      ["Discount Applies To", "Dentures, crowns, gum treatments, general care", "Same, plus implants", "Same, plus implants & cosmetic treatments"]
    ]
  };

  const sampleSavingsTable = {
    headers: ["Treatment", "Standard Price", "10% (Basic)", "15% (Standard)", "20% (Premium)"],
    rows: [
      ["Zirconia Crown (monolithic)", "₹5,000", "₹4,500", "₹4,250", "₹4,000"],
      ["Complete Denture (per arch)", "₹15,000", "₹13,500", "₹12,750", "₹12,000"],
      ["Single Dental Implant (fixture only)", "₹20,000", "₹18,000", "₹17,000", "₹16,000"],
      ["Composite Veneers (per tooth)", "₹4,000", "₹3,600", "₹3,400", "₹3,200"],
      ["RCT — Molar", "₹5,000", "₹4,500", "₹4,250", "₹4,000"]
    ]
  };

  const faqs = [
    {
      q: "Can I upgrade my membership tier later?",
      a: "Yes — you can upgrade to a higher tier at any time by paying the difference in membership fees. Speak to our reception team to process an upgrade."
    },
    {
      q: "Do membership plans cover the full cost of treatment?",
      a: "No — memberships provide a percentage discount on treatments (10–20%, depending on tier) rather than full coverage. This helps make both routine and advanced care more affordable."
    },
    {
      q: "What happens if I don't use all my included visits in a year?",
      a: "Unused visits/benefits do not carry over to the next membership period, so we encourage members to schedule their routine check-ups and cleanings throughout the year."
    },
    {
      q: "Is there a family size limit for the Family Plan?",
      a: "Please check with our front-desk team for the specific number of family members covered under each Family Plan tier, as this may vary by plan."
    },
    {
      q: "How do I renew my membership?",
      a: "We'll send a reminder ahead of your renewal date. You can renew in person at the clinic, keeping your plan active without any lapse in benefits."
    }
  ];

  const terms = [
    "Membership is valid for 12 months from the date of enrollment.",
    "The 2 free consultations and 2 free cleanings must be used within the membership year; unused visits do not carry forward.",
    "Discounts apply to treatment fees at Fiji Dental Care only, and cannot be combined with certain other ongoing clinic offers unless stated at the time.",
    "Family Plan covers up to 4 named members, registered at enrollment.",
    "Enrollment and renewal are completed in person at the clinic.",
    "All prices are subject to revision; members will be notified in advance of any changes at renewal."
  ];

  const steps = [
    {
      num: "1",
      title: "Choose Your Category",
      desc: "Decide whether an Individual, Family, or Senior plan best fits your needs. Not sure? Our front-desk team can help you choose during your visit or over a phone call."
    },
    {
      num: "2",
      title: "Select Your Tier",
      desc: "Pick the Basic, Standard, or Premium tier based on how often you visit and the level of savings you'd like. You can review the full comparison chart in-clinic or request it by phone/email."
    },
    {
      num: "3",
      title: "Sign Up at the Clinic",
      desc: "Membership enrollment is completed in person at Fiji Dental Care. Visit our reception desk, and our team will guide you through a simple sign-up form and explain your plan's benefits in detail."
    },
    {
      num: "4",
      title: "Make Your Membership Payment",
      desc: "Membership fees are paid upfront for the plan period (e.g., annually). Our team will confirm the exact amount based on your chosen category and tier, and share accepted payment methods."
    },
    {
      num: "5",
      title: "Start Using Your Benefits Immediately",
      desc: "Once enrolled, your membership discounts and included benefits apply from your very next visit — simply mention your membership at check-in, and the applicable discount will be applied to your treatment."
    }
  ];

  const fadeInVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { type: 'spring' as const, stiffness: 75, damping: 15 } 
    }
  };

  return (
    <>
      <JsonLd type="BreadcrumbList" data={breadcrumbData} />

      <article className="bg-[#FFF8F0] dark:bg-[#1A120B] min-h-screen font-sans text-foreground overflow-hidden relative">
        
        {/* Soft Background Gradients */}
        <div className="absolute top-[5%] left-[-15%] w-[50%] aspect-square rounded-full bg-[radial-gradient(ellipse_at_center,rgba(201,166,107,0.06),transparent_60%)] pointer-events-none" />
        <div className="absolute top-[45%] right-[-20%] w-[60%] aspect-square rounded-full bg-[radial-gradient(ellipse_at_center,rgba(74,52,40,0.05),transparent_60%)] pointer-events-none" />

        {/* 1. Page Header / Banner */}
        <section className="py-20 md:py-32 bg-[#F8F3EB]/55 dark:bg-[#2D2118]/15 border-b border-border relative text-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
            <span className="text-[10px] font-bold tracking-widest text-accent uppercase bg-accent/15 px-4 py-1.5 rounded-full border border-accent/20 inline-block">
              {content.subtitle}
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-foreground font-serif leading-tight max-w-4xl mx-auto">
              {content.title}
            </h1>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              {content.description}
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-4">
              <a href="#compare-plans-section">
                <Button variant="premium" className="bg-[#4A3428] text-[#FFF8F0] dark:bg-[#FFF8F0] dark:text-[#4A3428] border border-[#C9A66B]/30 hover:bg-[#6B4F3F] hover:text-white font-bold shadow-xl shadow-black/10 px-8 py-6 rounded-2xl btn-magnetic transition-all duration-300">
                  Compare Plans
                </Button>
              </a>
              <Link href="/appointment">
                <Button variant="outline" className="border-border text-foreground hover:bg-secondary/15 px-8 py-6 rounded-2xl">
                  Book a Consultation
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* 2. Why Become a Member? */}
        <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-border/40">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            <motion.div 
              className="lg:col-span-5 space-y-6"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInVariants}
            >
              <span className="text-[10px] font-bold tracking-widest text-accent uppercase bg-accent/10 px-3 py-1 rounded-full inline-block">
                Why Join?
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold text-foreground font-serif leading-tight">
                Why Become a Member?
              </h2>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                Dental care works best when it's regular, not occasional. Our membership plans are designed to encourage preventive visits while making both routine and advanced treatments easier on your budget.
              </p>
            </motion.div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {whyJoinBenefits.map((b, i) => {
                  const IconComp = b.icon;
                  return (
                    <motion.div 
                      key={i}
                      className="p-6 rounded-[28px] border border-border bg-[#F8F3EB]/60 dark:bg-[#2D2118]/25 shadow-sm hover:border-accent/30 transition-all duration-300 flex flex-col justify-between gap-4"
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, margin: "-100px" }}
                      variants={fadeInVariants}
                    >
                      <div className="w-10 h-10 rounded-2xl bg-accent/10 border border-accent/25 flex items-center justify-center text-accent">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-extrabold text-foreground font-serif text-sm">{b.title}</h4>
                        <p className="text-xs text-muted-foreground leading-relaxed">{b.desc}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

          </div>
        </section>

        {/* 3. Our Membership Categories */}
        <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-border/40">
          <div className="text-center mb-16 space-y-3">
            <span className="text-[10px] font-bold tracking-widest text-accent uppercase">
              Categories
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground font-serif">
              Choose the Plan That Fits Your Family
            </h2>
            <p className="text-xs md:text-sm text-muted-foreground font-sans max-w-2xl mx-auto leading-relaxed">
              We offer three membership categories, each available in three tiers — Basic, Standard, and Premium — so you can choose the level of coverage and savings that suits you best.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {categories.map((c, i) => {
              const IconComp = c.icon;
              return (
                <motion.div 
                  key={i}
                  className="p-8 rounded-[32px] border border-border bg-[#F8F3EB]/40 dark:bg-[#2D2118]/25 flex flex-col justify-between hover:border-accent/30 transition-all duration-300 relative shadow-sm"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  variants={fadeInVariants}
                >
                  <div className="space-y-6">
                    <div className="w-10 h-10 rounded-2xl bg-accent/10 border border-accent/25 flex items-center justify-center text-accent">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-xl font-bold text-foreground font-serif">{c.name}</h3>
                      <p className="text-xs text-muted-foreground leading-relaxed font-sans">{c.desc}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* 4. Membership Tiers */}
        <section className="py-20 bg-[#F8F3EB]/40 dark:bg-[#2D2118]/10 border-b border-border/40 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-center mb-16 space-y-3">
              <span className="text-[10px] font-bold tracking-widest text-accent uppercase">
                Membership Tiers
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-foreground font-serif">
                Basic, Standard & Premium — Pick Your Level of Savings
              </h2>
              <p className="text-xs md:text-sm text-muted-foreground font-sans max-w-2xl mx-auto leading-relaxed">
                Each membership category (Individual, Family, Senior) is available in three tiers. As you move up a tier, your discount percentage increases and additional benefits are included.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {tiers.map((t, idx) => {
                const IconComp = t.icon;
                return (
                  <motion.div 
                    key={idx}
                    className={`p-8 rounded-[32px] border bg-[#FFF8F0]/90 dark:bg-[#2D2118]/30 text-center space-y-6 transition-all duration-300 relative shadow-md ${t.popular ? 'border-accent ring-2 ring-accent/20 scale-[1.02]' : 'border-border'}`}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={fadeInVariants}
                  >
                    {t.popular && (
                      <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 text-[9px] font-bold tracking-widest text-accent uppercase bg-[#FFF8F0] dark:bg-[#2D2118] px-3.5 py-1 rounded-full border border-accent">
                        Popular Choice
                      </span>
                    )}

                    <div className="w-12 h-12 rounded-2xl bg-accent/10 border border-accent/25 flex items-center justify-center text-accent mx-auto">
                      <IconComp className="w-5.5 h-5.5" />
                    </div>

                    <div className="space-y-1">
                      <span className="text-xs font-bold text-accent tracking-widest uppercase block font-serif">
                        {t.name} Tier
                      </span>
                      <div className="text-4xl md:text-5xl font-black text-foreground font-serif">
                        {t.discount} <span className="text-xs text-muted-foreground font-semibold">Off</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h4 className="font-bold text-foreground text-xs font-serif uppercase tracking-wider">Best For</h4>
                      <p className="text-xs text-muted-foreground leading-relaxed font-sans">{t.bestFor}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Inclusions note exactly as requested */}
            <div className="mt-10 p-5 bg-[#FFF8F0] dark:bg-[#2D2118]/35 border border-accent/20 rounded-2xl max-w-2xl mx-auto flex items-start gap-3.5 shadow-sm">
              <Info className="w-5 h-5 text-accent shrink-0 mt-0.5" />
              <p className="text-[10px] text-muted-foreground italic leading-relaxed">
                (Note: Insert specific inclusions per tier — e.g., number of complimentary cleanings/check-ups per year, specific treatments covered — once finalized, so patients can see exact value at a glance.)
              </p>
            </div>

            <div className="text-center mt-12 flex flex-wrap justify-center gap-6 text-xs font-bold text-accent font-sans uppercase tracking-wider">
              <Link href="/contact" className="hover:underline flex items-center gap-2">
                <FileText className="w-4 h-4" /> Download Full Plan Comparison (PDF)
              </Link>
              <span className="text-muted-foreground/40 hidden sm:inline">|</span>
              <Link href="/contact" className="hover:underline">
                Ask Us Which Plan Is Right for You
              </Link>
            </div>

          </div>
        </section>

        {/* Detailed Plans Table Section */}
        <section id="compare-plans-section" className="py-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-border/40 relative">
          <div className="text-center mb-16 space-y-3">
            <span className="text-[10px] font-bold tracking-widest text-accent uppercase">
              Tier Details
            </span>
            <h2 className="text-3xl font-extrabold text-foreground font-serif">
              Membership Plan Comparison
            </h2>
            <p className="text-xs text-muted-foreground font-sans">
              Effective July 2026 — For website & in-clinic reference
            </p>
          </div>

          <div className="space-y-20">
            
            {/* Individual Plan Table */}
            <motion.div 
              className="space-y-6"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInVariants}
            >
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-foreground font-serif">Individual Plan</h3>
                <p className="text-xs text-muted-foreground mt-0.5 font-sans">Covers one patient</p>
              </div>

              <div className="rounded-3xl border border-border bg-[#F8F3EB]/40 dark:bg-[#2D2118]/25 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs md:text-sm font-sans">
                    <thead>
                      <tr className="border-b border-border bg-[#F8F3EB]/80 dark:bg-[#2D2118]/80 text-foreground font-bold sticky top-0 backdrop-blur-sm z-20">
                        <th className="p-4 md:p-5 font-serif font-bold text-sm">Individual Plan</th>
                        {individualTable.headers.slice(1).map((h, i) => (
                          <th key={i} className="p-4 md:p-5">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60 text-muted-foreground">
                      {individualTable.rows.map((row, idx) => (
                        <tr key={idx} className="hover:bg-[#F8F3EB]/35 dark:hover:bg-[#2D2118]/20 transition-all duration-350">
                          <td className="p-4 md:p-5 font-medium text-foreground">{row[0]}</td>
                          <td className="p-4 md:p-5">{row[1]}</td>
                          <td className="p-4 md:p-5 text-accent font-semibold">{row[2]}</td>
                          <td className="p-4 md:p-5">{row[3]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>

            {/* Family Plan Table */}
            <motion.div 
              className="space-y-6"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInVariants}
            >
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-4 border-b border-border/40">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-foreground font-serif">Family Plan</h3>
                  <p className="text-xs text-muted-foreground mt-0.5 font-sans">Covers up to 4 family members</p>
                </div>
                <div className="bg-accent/15 border border-accent/25 rounded-xl px-4 py-2 text-[10px] font-bold text-accent tracking-wide max-w-md">
                  Effective per-member cost: as low as ₹2,250/year at the Basic tier — a saving over four Individual Basic memberships.
                </div>
              </div>

              <div className="rounded-3xl border border-border bg-[#F8F3EB]/40 dark:bg-[#2D2118]/25 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs md:text-sm font-sans">
                    <thead>
                      <tr className="border-b border-border bg-[#F8F3EB]/80 dark:bg-[#2D2118]/80 text-foreground font-bold sticky top-0 backdrop-blur-sm z-20">
                        <th className="p-4 md:p-5 font-serif font-bold text-sm">Family Plan</th>
                        {familyTable.headers.slice(1).map((h, i) => (
                          <th key={i} className="p-4 md:p-5">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60 text-muted-foreground">
                      {familyTable.rows.map((row, idx) => (
                        <tr key={idx} className="hover:bg-[#F8F3EB]/35 dark:hover:bg-[#2D2118]/20 transition-all duration-350">
                          <td className="p-4 md:p-5 font-medium text-foreground">{row[0]}</td>
                          <td className="p-4 md:p-5">{row[1]}</td>
                          <td className="p-4 md:p-5 text-accent font-semibold">{row[2]}</td>
                          <td className="p-4 md:p-5">{row[3]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>

            {/* Senior Plan Table */}
            <motion.div 
              className="space-y-6"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInVariants}
            >
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-foreground font-serif">Senior Plan</h3>
                <p className="text-xs text-muted-foreground mt-0.5 font-sans">Covers one patient, tailored for treatments common in later life</p>
              </div>

              <div className="rounded-3xl border border-border bg-[#F8F3EB]/40 dark:bg-[#2D2118]/25 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs md:text-sm font-sans">
                    <thead>
                      <tr className="border-b border-border bg-[#F8F3EB]/80 dark:bg-[#2D2118]/80 text-foreground font-bold sticky top-0 backdrop-blur-sm z-20">
                        <th className="p-4 md:p-5 font-serif font-bold text-sm">Senior Plan</th>
                        {seniorTable.headers.slice(1).map((h, i) => (
                          <th key={i} className="p-4 md:p-5">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60 text-muted-foreground">
                      {seniorTable.rows.map((row, idx) => (
                        <tr key={idx} className="hover:bg-[#F8F3EB]/35 dark:hover:bg-[#2D2118]/20 transition-all duration-350">
                          <td className="p-4 md:p-5 font-medium text-foreground">{row[0]}</td>
                          <td className="p-4 md:p-5">{row[1]}</td>
                          <td className="p-4 md:p-5 text-accent font-semibold">{row[2]}</td>
                          <td className="p-4 md:p-5">{row[3]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>

          </div>
        </section>

        {/* 5. How to Join Timeline */}
        <section className="py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-border/40 relative">
          <div className="text-center mb-20 space-y-3">
            <span className="text-[10px] font-bold tracking-widest text-accent uppercase">
              Enrollment Process
            </span>
            <h2 className="text-3xl font-extrabold text-foreground font-serif">
              How to Join — It's Simple
            </h2>
            <p className="text-xs md:text-sm text-muted-foreground font-sans">
              Getting started with a Fiji Dental Care membership plan takes just a few easy steps:
            </p>
          </div>

          {/* Timeline */}
          <div className="space-y-12 relative before:absolute before:left-6 before:top-3 before:bottom-3 before:w-[2px] before:bg-accent/25 font-sans">
            {steps.map((step, index) => (
              <motion.div 
                key={index}
                className="flex gap-8 relative items-start"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={fadeInVariants}
              >
                <div className="w-12 h-12 rounded-full bg-accent text-[#FFF8F0] dark:text-[#1A120B] font-bold text-sm flex items-center justify-center shrink-0 border-4 border-[#FFF8F0] dark:border-[#1A120B] shadow-lg relative z-10 font-serif">
                  {step.num}
                </div>
                <div className="bg-[#F8F3EB]/40 dark:bg-[#2D2118]/25 border border-border rounded-3xl p-6 flex-grow space-y-2 shadow-sm hover:border-accent/20 transition-colors duration-300">
                  <h4 className="font-extrabold text-foreground text-sm font-serif">Step {step.num}: {step.title}</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Good to know section exactly as requested */}
          <div className="mt-16 p-6 md:p-8 rounded-[32px] border border-border bg-[#FFF8F0] dark:bg-[#2D2118]/30 space-y-4 text-xs text-muted-foreground leading-relaxed shadow-sm">
            <h4 className="font-extrabold text-foreground font-serif text-sm">Good to know:</h4>
            <ul className="space-y-3 list-disc pl-4 font-sans">
              <li>Memberships are typically valid for 12 months from the date of enrollment, with renewal reminders sent before expiry.</li>
              <li>Family plans require all covered members to be registered at the time of enrollment (documentation such as ID proof may be requested).</li>
              <li>Membership benefits apply only to treatments availed at Fiji Dental Care and cannot be combined with certain other ongoing offers, unless stated otherwise.</li>
              <li>For any questions about your plan or to upgrade/downgrade a tier, simply speak to our front-desk team at your next visit.</li>
            </ul>
          </div>

          <div className="text-center mt-12 flex flex-wrap justify-center gap-4 font-sans text-xs font-bold uppercase tracking-wider">
            <Link href="/contact">
              <Button className="bg-[#4A3428] text-[#FFF8F0] dark:bg-[#FFF8F0] dark:text-[#4A3428] font-bold rounded-2xl px-6 py-5 flex items-center gap-2 btn-magnetic">
                Visit Us to Enroll
              </Button>
            </Link>
            <a href="tel:+919442157174">
              <Button variant="outline" className="border-border text-foreground hover:bg-secondary/15 rounded-2xl px-6 py-5 flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-accent" /> Call to Ask About Membership Plans
              </Button>
            </a>
          </div>
        </section>

        {/* 6. Sample Savings — What a Discount Looks Like */}
        <section className="py-24 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-border/40">
          <div className="text-center mb-16 space-y-3">
            <span className="text-[10px] font-bold tracking-widest text-accent uppercase">
              Financial Breakdown
            </span>
            <h2 className="text-3xl font-extrabold text-foreground font-serif">
              Sample Savings — What a Discount Looks Like
            </h2>
            <p className="text-xs text-muted-foreground leading-relaxed font-sans">
              (Based on tariff card pricing; for illustration on the website)
            </p>
          </div>

          <div className="rounded-3xl border border-border bg-[#F8F3EB]/40 dark:bg-[#2D2118]/25 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs md:text-sm font-sans">
                <thead>
                  <tr className="border-b border-border bg-[#F8F3EB]/80 dark:bg-[#2D2118]/80 text-foreground font-bold">
                    {sampleSavingsTable.headers.map((h, i) => (
                      <th key={i} className={`p-4 md:p-5 ${i === 0 ? 'font-serif font-bold text-sm' : ''}`}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60 text-muted-foreground">
                  {sampleSavingsTable.rows.map((row, idx) => (
                    <tr key={idx} className="hover:bg-[#F8F3EB]/35 dark:hover:bg-[#2D2118]/20 transition-all duration-350">
                      <td className="p-4 md:p-5 font-medium text-foreground">{row[0]}</td>
                      <td className="p-4 md:p-5">{row[1]}</td>
                      <td className="p-4 md:p-5">{row[2]}</td>
                      <td className="p-4 md:p-5 text-accent/90 font-semibold">{row[3]}</td>
                      <td className="p-4 md:p-5 text-accent font-bold">{row[4]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 7. FAQs — Membership Plans */}
        <section className="py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-border/40">
          <div className="text-center mb-16 space-y-3">
            <span className="text-[10px] font-bold tracking-widest text-accent uppercase">
              Common Questions
            </span>
            <h2 className="text-3xl font-extrabold text-foreground font-serif">
              FAQs — Membership Plans
            </h2>
            <p className="text-xs text-muted-foreground font-sans">Answers regarding billing, cancellations and upgrades</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = activeFaqIdx === idx;
              return (
                <div 
                  key={idx} 
                  className="rounded-3xl border border-border bg-[#F8F3EB]/40 dark:bg-[#2D2118]/25 overflow-hidden transition-all duration-300 shadow-sm"
                >
                  <button
                    onClick={() => setActiveFaqIdx(isOpen ? null : idx)}
                    className="w-full px-6 py-5 flex justify-between items-center text-left text-foreground hover:text-accent transition-colors font-serif font-bold text-sm md:text-base cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`w-4.5 h-4.5 text-accent shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      >
                        <div className="px-6 pb-6 text-xs md:text-sm text-muted-foreground leading-relaxed font-sans border-t border-border/20 pt-4">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

        {/* 8. Terms Section */}
        <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-6 md:p-8 rounded-[32px] border border-border bg-[#F8F3EB]/40 dark:bg-[#2D2118]/20 space-y-4 text-xs text-muted-foreground leading-relaxed shadow-sm">
            <h3 className="text-base font-extrabold text-foreground font-serif">Terms Applicable to All Plans</h3>
            <ul className="space-y-2 list-disc pl-4 font-sans">
              {terms.map((term, i) => (
                <li key={i}>{term}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* 9. Closing CTA Banner */}
        <section className="py-24 bg-[#2D2118] text-white border-t border-[#4A3428] relative overflow-hidden text-center">
          <div className="absolute inset-0 bg-[radial-gradient(rgba(201,166,107,0.06)_1.5px,transparent_1.5px)] bg-[size:2.5rem_2.5rem] pointer-events-none" />
          
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8">
            <h2 className="text-3xl md:text-6xl font-extrabold font-serif leading-tight">
              Start Saving on Your Family's Dental Care Today
            </h2>
            <p className="text-sm md:text-base text-[#E7D8C9]/70 max-w-xl mx-auto font-sans leading-relaxed">
              Speak to our team about which membership plan is right for you — no obligation, just honest guidance.
            </p>
            <div className="pt-4 font-sans">
              <Link href="/appointment">
                <Button className="bg-accent text-primary-foreground font-bold btn-magnetic shadow-2xl shadow-accent/25 px-10 py-7 rounded-2xl text-sm transition-all duration-300">
                  Enroll in a Membership Plan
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
