"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { JsonLd } from '@/components/shared/json-ld';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, ChevronDown, Award, DollarSign, Users, FileText, PhoneCall, Info, User, Heart, Crown, Check, Minus, Star, ArrowRight, X, Loader2, Sparkles } from 'lucide-react';
import { useCmsContent } from '@/hooks/use-cms-content';

const fallbackMembership = {
  title: 'Quality Dental Care, Made Affordable and Predictable',
  subtitle: 'Membership Plans',
  description: 'At Fiji Dental Care, we believe consistent dental care shouldn\'t come with financial surprises. Our membership plans are designed to make routine and advanced treatments more affordable — with transparent, tiered benefits for individuals, families, and seniors.'
};

export default function MembershipPlansPage() {
  const content = useCmsContent('membership', fallbackMembership);
  const [activeFaqIdx, setActiveFaqIdx] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<'individual' | 'family' | 'senior'>('individual');
  const [isRecommendModalOpen, setIsRecommendModalOpen] = useState(false);
  const [recommendStep, setRecommendStep] = useState<'form' | 'success'>('form');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    coverage: 'individual',
    ageBracket: 'adult',
    concern: 'Routine checkups & cleaning',
  });

  const getRecommendation = () => {
    let category = "Individual";
    let tier = "Standard";
    let description = "This plan covers your routine checkups, cleanings, and digital X-rays while providing a 15% discount on general dental care.";

    if (formData.coverage === 'family') {
      category = "Family";
    } else if (formData.ageBracket === 'senior') {
      category = "Senior";
    }

    const concernLower = formData.concern.toLowerCase();
    if (concernLower.includes("implant") || concernLower.includes("veneer") || concernLower.includes("makeover")) {
      tier = "Premium";
      description = `Based on your interest in advanced specialist procedures (${formData.concern}), we recommend the Premium tier. It covers specialist procedures like implants and cosmetic work and offers the maximum 20% discount.`;
    } else if (concernLower.includes("denture") || concernLower.includes("rehab") || concernLower.includes("worn")) {
      tier = "Standard";
      description = `Based on your interest in dentures and reconstruction, the Standard or Premium tier is recommended. Standard includes a 15% discount and covers implants/dentures.`;
    } else {
      tier = "Standard";
      description = `The Standard tier is recommended for routine, regular care. It includes 2 free consultations, 2 free cleanings, and a 15% discount on standard dental treatments.`;
    }

    return { planName: `${category} Plan — ${tier} Tier`, description };
  };

  const handleSubmitRecommendation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    setIsSubmitting(true);
    try {
      const rec = getRecommendation();
      const message = `[PLAN RECOMMENDATION REQUEST]
• Name: ${formData.name}
• Phone: ${formData.phone}
• Category Choice: ${formData.coverage === 'family' ? 'Family' : 'Individual'}
• Age Bracket: ${formData.ageBracket === 'senior' ? 'Senior (60+)' : 'Adult (18-60)'}
• Primary Concern: ${formData.concern}
• Calculated Recommendation: ${rec.planName}`;

      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: 'drajila@fijidentalcare.com',
          phone: formData.phone,
          subject: 'Plan Recommendation Request',
          message: message,
        }),
      });

      if (res.ok) {
        setRecommendStep('success');
      } else {
        alert('Could not submit request. Please try again.');
      }
    } catch (err) {
      console.error(err);
      alert('Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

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
      icon: Crown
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
                  onClick={() => {
                    const tabMap = ['individual', 'family', 'senior'] as const;
                    setActiveTab(tabMap[i]);
                    document.getElementById('compare-plans-section')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="p-8 rounded-[32px] border border-border bg-[#F8F3EB]/40 dark:bg-[#2D2118]/25 flex flex-col justify-between hover:border-accent/30 hover:shadow-md hover:-translate-y-1 transition-all duration-300 relative shadow-sm cursor-pointer"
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

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-8 max-w-5xl mx-auto">
              {tiers.map((t, idx) => {
                const IconComp = t.icon;
                return (
                  <motion.div 
                    key={idx}
                    onClick={() => {
                      document.getElementById('compare-plans-section')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={`p-6 sm:p-8 rounded-[28px] sm:rounded-[32px] border bg-[#FFF8F0]/90 dark:bg-[#2D2118]/30 text-center space-y-5 sm:space-y-6 transition-all duration-300 relative shadow-md cursor-pointer hover:shadow-lg hover:-translate-y-1 ${t.popular ? 'border-accent ring-2 ring-accent/20 md:scale-[1.02]' : 'border-border'}`}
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
                      <div className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground font-serif">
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
            <div className="mt-8 sm:mt-10 p-4 sm:p-5 bg-[#FFF8F0] dark:bg-[#2D2118]/35 border border-accent/20 rounded-2xl max-w-2xl mx-auto flex items-start gap-3.5 shadow-sm">
              <Info className="w-5 h-5 text-accent shrink-0 mt-0.5" />
              <p className="text-[10px] sm:text-[11px] text-muted-foreground italic leading-relaxed">
                (Note: Complimentary check-ups and cleanings are included in active membership plans. Speak with our reception team for personalized plan recommendations.)
              </p>
            </div>

            <div className="text-center mt-8 sm:mt-12 flex flex-wrap justify-center gap-4 sm:gap-6 text-xs font-bold text-accent font-sans uppercase tracking-wider">
              <Link href="/contact" className="hover:underline flex items-center gap-2">
                <FileText className="w-4 h-4" /> Download Plan Guide (PDF)
              </Link>
              <span className="text-muted-foreground/40 hidden sm:inline">|</span>
              <Link href="/contact" className="hover:underline">
                Ask Us Which Plan Is Right for You
              </Link>
            </div>

          </div>
        </section>

        {/* Detailed Plans Section — Tabbed Redesign */}
        <section id="compare-plans-section" className="py-16 sm:py-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-border/40 relative">
          <div className="text-center mb-10 sm:mb-16 space-y-3">
            <span className="text-[10px] font-bold tracking-widest text-accent uppercase">
              Tier Details
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-foreground font-serif">
              Membership Plan Comparison
            </h2>
            <p className="text-xs text-muted-foreground font-sans">
              Effective 2026 — Available for all clinic patients
            </p>
          </div>

          {/* Tab Navigation */}
          <div className="flex justify-center mb-10 sm:mb-14">
            <div className="inline-flex rounded-2xl bg-[#F8F3EB]/80 dark:bg-[#2D2118]/50 border border-border p-1.5 gap-1 shadow-inner">
              {([
                { key: 'individual', label: 'Individual', icon: User },
                { key: 'family',     label: 'Family',     icon: Users },
                { key: 'senior',     label: 'Senior',     icon: Heart },
              ] as const).map(({ key, label, icon: Icon }) => (
                <button
                  key={key}
                  onClick={() => setActiveTab(key)}
                  className={`flex items-center gap-2 px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer ${
                    activeTab === key
                      ? 'bg-[#4A3428] text-[#FFF8F0] shadow-lg shadow-black/10'
                      : 'text-muted-foreground hover:text-foreground hover:bg-[#F8F3EB] dark:hover:bg-[#2D2118]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <AnimatePresence mode="wait">
            {activeTab === 'individual' && (
              <motion.div
                key="individual"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
              >
                {/* Individual Plan - sub-header */}
                <div className="text-center mb-8">
                  <p className="text-xs text-muted-foreground font-sans">
                    Covers <span className="font-bold text-foreground">1 patient</span> — ideal for single adults looking for predictable, affordable dental care
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-7">
                  {/* Basic */}
                  <div className="relative rounded-[28px] border border-border bg-[#FFF8F0] dark:bg-[#2D2118]/40 overflow-hidden shadow-sm hover:border-accent/30 hover:shadow-md transition-all duration-300 flex flex-col">
                    <div className="px-6 pt-8 pb-5 border-b border-border/50 text-center space-y-2">
                      <div className="w-10 h-10 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mx-auto">
                        <ShieldCheck className="w-5 h-5" />
                      </div>
                      <span className="block text-[10px] font-bold tracking-widest text-muted-foreground uppercase mt-3">Basic</span>
                      <div className="text-3xl font-black text-foreground font-serif">₹2,999<span className="text-xs font-medium text-muted-foreground">/yr</span></div>
                      <span className="inline-block text-[10px] font-bold text-accent bg-accent/10 px-3 py-1 rounded-full border border-accent/20">10% Off Treatments</span>
                    </div>
                    <ul className="px-6 py-5 space-y-3 flex-grow text-xs font-sans">
                      {[
                        { text: '2 Free Consultations/Year', included: true },
                        { text: '2 Free Cleanings/Year', included: true },
                        { text: 'Priority Scheduling', included: false },
                        { text: 'Complimentary Digital X-ray', included: false },
                      ].map((f, i) => (
                        <li key={i} className={`flex items-center gap-2.5 ${f.included ? 'text-foreground' : 'text-muted-foreground/50'}`}>
                          {f.included
                            ? <Check className="w-4 h-4 text-accent shrink-0" />
                            : <Minus className="w-4 h-4 text-border shrink-0" />
                          }
                          {f.text}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Standard — Popular */}
                  <div className="relative rounded-[28px] border-2 border-accent bg-[#FFF8F0] dark:bg-[#2D2118]/40 overflow-hidden shadow-lg shadow-accent/10 ring-4 ring-accent/10 flex flex-col">
                    <div className="absolute top-0 left-0 right-0 bg-accent text-[#FFF8F0] text-[9px] font-bold tracking-widest uppercase text-center py-1.5 flex items-center justify-center gap-1.5">
                      <Star className="w-3 h-3" /> Most Popular
                    </div>
                    <div className="px-6 pt-11 pb-5 border-b border-accent/30 text-center space-y-2">
                      <div className="w-10 h-10 rounded-2xl bg-accent/15 border border-accent/30 flex items-center justify-center text-accent mx-auto">
                        <Award className="w-5 h-5" />
                      </div>
                      <span className="block text-[10px] font-bold tracking-widest text-accent uppercase mt-3">Standard</span>
                      <div className="text-3xl font-black text-foreground font-serif">₹4,999<span className="text-xs font-medium text-muted-foreground">/yr</span></div>
                      <span className="inline-block text-[10px] font-bold text-accent bg-accent/15 px-3 py-1 rounded-full border border-accent/30">15% Off Treatments</span>
                    </div>
                    <ul className="px-6 py-5 space-y-3 flex-grow text-xs font-sans">
                      {[
                        { text: '2 Free Consultations/Year', included: true },
                        { text: '2 Free Cleanings/Year', included: true },
                        { text: 'Priority Scheduling', included: true },
                        { text: 'Complimentary Digital X-ray', included: false },
                      ].map((f, i) => (
                        <li key={i} className={`flex items-center gap-2.5 ${f.included ? 'text-foreground font-medium' : 'text-muted-foreground/50'}`}>
                          {f.included
                            ? <Check className="w-4 h-4 text-accent shrink-0" />
                            : <Minus className="w-4 h-4 text-border shrink-0" />
                          }
                          {f.text}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Premium */}
                  <div className="relative rounded-[28px] border border-border bg-gradient-to-br from-[#2D2118] to-[#4A3428] overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col">
                    <div className="px-6 pt-8 pb-5 border-b border-white/10 text-center space-y-2">
                      <div className="w-10 h-10 rounded-2xl bg-accent/20 border border-accent/30 flex items-center justify-center text-accent mx-auto">
                        <Crown className="w-5 h-5" />
                      </div>
                      <span className="block text-[10px] font-bold tracking-widest text-accent/80 uppercase mt-3">Premium</span>
                      <div className="text-3xl font-black text-[#FFF8F0] font-serif">₹7,999<span className="text-xs font-medium text-[#E7D8C9]/70">/yr</span></div>
                      <span className="inline-block text-[10px] font-bold text-accent bg-accent/20 px-3 py-1 rounded-full border border-accent/30">20% Off Treatments</span>
                    </div>
                    <ul className="px-6 py-5 space-y-3 flex-grow text-xs font-sans">
                      {[
                        { text: '2 Free Consultations/Year', included: true },
                        { text: '2 Free Cleanings/Year', included: true },
                        { text: 'Priority Scheduling', included: true },
                        { text: 'Complimentary Digital X-ray', included: true },
                      ].map((f, i) => (
                        <li key={i} className="flex items-center gap-2.5 text-[#E7D8C9] font-medium">
                          <Check className="w-4 h-4 text-accent shrink-0" />
                          {f.text}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'family' && (
              <motion.div
                key="family"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
              >
                {/* Family Plan - sub-header */}
                <div className="text-center mb-8 space-y-2">
                  <p className="text-xs text-muted-foreground font-sans">
                    Covers up to <span className="font-bold text-foreground">4 family members</span> — better combined value than individual memberships
                  </p>
                  <div className="inline-block bg-accent/10 border border-accent/25 rounded-xl px-4 py-2 text-[10px] font-bold text-accent tracking-wide">
                    Effective per-member cost: as low as ₹2,250/year at the Basic tier
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-7">
                  {/* Basic */}
                  <div className="relative rounded-[28px] border border-border bg-[#FFF8F0] dark:bg-[#2D2118]/40 overflow-hidden shadow-sm hover:border-accent/30 hover:shadow-md transition-all duration-300 flex flex-col">
                    <div className="px-6 pt-8 pb-5 border-b border-border/50 text-center space-y-2">
                      <div className="w-10 h-10 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mx-auto">
                        <ShieldCheck className="w-5 h-5" />
                      </div>
                      <span className="block text-[10px] font-bold tracking-widest text-muted-foreground uppercase mt-3">Basic</span>
                      <div className="text-3xl font-black text-foreground font-serif">₹8,999<span className="text-xs font-medium text-muted-foreground">/yr</span></div>
                      <span className="inline-block text-[10px] font-bold text-accent bg-accent/10 px-3 py-1 rounded-full border border-accent/20">10% Off Treatments</span>
                    </div>
                    <ul className="px-6 py-5 space-y-3 flex-grow text-xs font-sans">
                      {[
                        { text: '2 Free Consultations/member', included: true },
                        { text: '2 Free Cleanings/member', included: true },
                        { text: '4 Members Covered', included: true },
                        { text: 'Priority Scheduling', included: false },
                        { text: 'Digital X-ray (per member)', included: false },
                      ].map((f, i) => (
                        <li key={i} className={`flex items-center gap-2.5 ${f.included ? 'text-foreground' : 'text-muted-foreground/50'}`}>
                          {f.included
                            ? <Check className="w-4 h-4 text-accent shrink-0" />
                            : <Minus className="w-4 h-4 text-border shrink-0" />
                          }
                          {f.text}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Standard — Popular */}
                  <div className="relative rounded-[28px] border-2 border-accent bg-[#FFF8F0] dark:bg-[#2D2118]/40 overflow-hidden shadow-lg shadow-accent/10 ring-4 ring-accent/10 flex flex-col">
                    <div className="absolute top-0 left-0 right-0 bg-accent text-[#FFF8F0] text-[9px] font-bold tracking-widest uppercase text-center py-1.5 flex items-center justify-center gap-1.5">
                      <Star className="w-3 h-3" /> Most Popular
                    </div>
                    <div className="px-6 pt-11 pb-5 border-b border-accent/30 text-center space-y-2">
                      <div className="w-10 h-10 rounded-2xl bg-accent/15 border border-accent/30 flex items-center justify-center text-accent mx-auto">
                        <Award className="w-5 h-5" />
                      </div>
                      <span className="block text-[10px] font-bold tracking-widest text-accent uppercase mt-3">Standard</span>
                      <div className="text-3xl font-black text-foreground font-serif">₹13,999<span className="text-xs font-medium text-muted-foreground">/yr</span></div>
                      <span className="inline-block text-[10px] font-bold text-accent bg-accent/15 px-3 py-1 rounded-full border border-accent/30">15% Off Treatments</span>
                    </div>
                    <ul className="px-6 py-5 space-y-3 flex-grow text-xs font-sans">
                      {[
                        { text: '2 Free Consultations/member', included: true },
                        { text: '2 Free Cleanings/member', included: true },
                        { text: '4 Members Covered', included: true },
                        { text: 'Priority Scheduling', included: true },
                        { text: 'Digital X-ray (per member)', included: false },
                      ].map((f, i) => (
                        <li key={i} className={`flex items-center gap-2.5 ${f.included ? 'text-foreground font-medium' : 'text-muted-foreground/50'}`}>
                          {f.included
                            ? <Check className="w-4 h-4 text-accent shrink-0" />
                            : <Minus className="w-4 h-4 text-border shrink-0" />
                          }
                          {f.text}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Premium */}
                  <div className="relative rounded-[28px] border border-border bg-gradient-to-br from-[#2D2118] to-[#4A3428] overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col">
                    <div className="px-6 pt-8 pb-5 border-b border-white/10 text-center space-y-2">
                      <div className="w-10 h-10 rounded-2xl bg-accent/20 border border-accent/30 flex items-center justify-center text-accent mx-auto">
                        <Crown className="w-5 h-5" />
                      </div>
                      <span className="block text-[10px] font-bold tracking-widest text-accent/80 uppercase mt-3">Premium</span>
                      <div className="text-3xl font-black text-[#FFF8F0] font-serif">₹19,999<span className="text-xs font-medium text-[#E7D8C9]/70">/yr</span></div>
                      <span className="inline-block text-[10px] font-bold text-accent bg-accent/20 px-3 py-1 rounded-full border border-accent/30">20% Off Treatments</span>
                    </div>
                    <ul className="px-6 py-5 space-y-3 flex-grow text-xs font-sans">
                      {[
                        { text: '2 Free Consultations/member' },
                        { text: '2 Free Cleanings/member' },
                        { text: '4 Members Covered' },
                        { text: 'Priority Scheduling' },
                        { text: 'Digital X-ray (per member)' },
                      ].map((f, i) => (
                        <li key={i} className="flex items-center gap-2.5 text-[#E7D8C9] font-medium">
                          <Check className="w-4 h-4 text-accent shrink-0" />
                          {f.text}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'senior' && (
              <motion.div
                key="senior"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
              >
                {/* Senior Plan - sub-header */}
                <div className="text-center mb-8 space-y-2">
                  <p className="text-xs text-muted-foreground font-sans">
                    Tailored for <span className="font-bold text-foreground">older adults</span> — emphasis on dentures, crowns, gum care & advanced treatments
                  </p>
                  <div className="inline-block bg-accent/10 border border-accent/20 rounded-xl px-4 py-2 text-[10px] font-bold text-accent tracking-wide">
                    Priority scheduling included across all tiers
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-7">
                  {/* Basic */}
                  <div className="relative rounded-[28px] border border-border bg-[#FFF8F0] dark:bg-[#2D2118]/40 overflow-hidden shadow-sm hover:border-accent/30 hover:shadow-md transition-all duration-300 flex flex-col">
                    <div className="px-6 pt-8 pb-5 border-b border-border/50 text-center space-y-2">
                      <div className="w-10 h-10 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mx-auto">
                        <ShieldCheck className="w-5 h-5" />
                      </div>
                      <span className="block text-[10px] font-bold tracking-widest text-muted-foreground uppercase mt-3">Basic</span>
                      <div className="text-3xl font-black text-foreground font-serif">₹3,499<span className="text-xs font-medium text-muted-foreground">/yr</span></div>
                      <span className="inline-block text-[10px] font-bold text-accent bg-accent/10 px-3 py-1 rounded-full border border-accent/20">10% Off Treatments</span>
                    </div>
                    <ul className="px-6 py-5 space-y-3 flex-grow text-xs font-sans">
                      {[
                        { text: '2 Free Consultations/Year', included: true },
                        { text: '2 Free Cleanings/Year', included: true },
                        { text: 'Priority Scheduling', included: true },
                        { text: 'Complimentary Digital X-ray', included: false },
                        { text: 'Covers Implants', included: false },
                        { text: 'Covers Cosmetic Treatments', included: false },
                      ].map((f, i) => (
                        <li key={i} className={`flex items-center gap-2.5 ${f.included ? 'text-foreground' : 'text-muted-foreground/50'}`}>
                          {f.included
                            ? <Check className="w-4 h-4 text-accent shrink-0" />
                            : <Minus className="w-4 h-4 text-border shrink-0" />
                          }
                          {f.text}
                        </li>
                      ))}
                    </ul>
                    <div className="px-6 pb-5">
                      <p className="text-[10px] text-muted-foreground bg-[#F8F3EB] dark:bg-[#2D2118]/60 rounded-xl px-3 py-2 leading-relaxed border border-border/50">
                        Discount covers dentures, crowns, gum treatments & general care
                      </p>
                    </div>
                  </div>

                  {/* Standard — Popular */}
                  <div className="relative rounded-[28px] border-2 border-accent bg-[#FFF8F0] dark:bg-[#2D2118]/40 overflow-hidden shadow-lg shadow-accent/10 ring-4 ring-accent/10 flex flex-col">
                    <div className="absolute top-0 left-0 right-0 bg-accent text-[#FFF8F0] text-[9px] font-bold tracking-widest uppercase text-center py-1.5 flex items-center justify-center gap-1.5">
                      <Star className="w-3 h-3" /> Most Popular
                    </div>
                    <div className="px-6 pt-11 pb-5 border-b border-accent/30 text-center space-y-2">
                      <div className="w-10 h-10 rounded-2xl bg-accent/15 border border-accent/30 flex items-center justify-center text-accent mx-auto">
                        <Award className="w-5 h-5" />
                      </div>
                      <span className="block text-[10px] font-bold tracking-widest text-accent uppercase mt-3">Standard</span>
                      <div className="text-3xl font-black text-foreground font-serif">₹5,499<span className="text-xs font-medium text-muted-foreground">/yr</span></div>
                      <span className="inline-block text-[10px] font-bold text-accent bg-accent/15 px-3 py-1 rounded-full border border-accent/30">15% Off Treatments</span>
                    </div>
                    <ul className="px-6 py-5 space-y-3 flex-grow text-xs font-sans">
                      {[
                        { text: '2 Free Consultations/Year', included: true },
                        { text: '2 Free Cleanings/Year', included: true },
                        { text: 'Priority Scheduling', included: true },
                        { text: 'Complimentary Digital X-ray', included: false },
                        { text: 'Covers Implants', included: true },
                        { text: 'Covers Cosmetic Treatments', included: false },
                      ].map((f, i) => (
                        <li key={i} className={`flex items-center gap-2.5 ${f.included ? 'text-foreground font-medium' : 'text-muted-foreground/50'}`}>
                          {f.included
                            ? <Check className="w-4 h-4 text-accent shrink-0" />
                            : <Minus className="w-4 h-4 text-border shrink-0" />
                          }
                          {f.text}
                        </li>
                      ))}
                    </ul>
                    <div className="px-6 pb-5">
                      <p className="text-[10px] text-accent bg-accent/10 rounded-xl px-3 py-2 leading-relaxed border border-accent/20 font-medium">
                        Same as Basic, plus dental implants
                      </p>
                    </div>
                  </div>

                  {/* Premium */}
                  <div className="relative rounded-[28px] border border-border bg-gradient-to-br from-[#2D2118] to-[#4A3428] overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col">
                    <div className="px-6 pt-8 pb-5 border-b border-white/10 text-center space-y-2">
                      <div className="w-10 h-10 rounded-2xl bg-accent/20 border border-accent/30 flex items-center justify-center text-accent mx-auto">
                        <Crown className="w-5 h-5" />
                      </div>
                      <span className="block text-[10px] font-bold tracking-widest text-accent/80 uppercase mt-3">Premium</span>
                      <div className="text-3xl font-black text-[#FFF8F0] font-serif">₹8,499<span className="text-xs font-medium text-[#E7D8C9]/70">/yr</span></div>
                      <span className="inline-block text-[10px] font-bold text-accent bg-accent/20 px-3 py-1 rounded-full border border-accent/30">20% Off Treatments</span>
                    </div>
                    <ul className="px-6 py-5 space-y-3 flex-grow text-xs font-sans">
                      {[
                        { text: '2 Free Consultations/Year' },
                        { text: '2 Free Cleanings/Year' },
                        { text: 'Priority Scheduling' },
                        { text: 'Complimentary Digital X-ray' },
                        { text: 'Covers Implants' },
                        { text: 'Covers Cosmetic Treatments' },
                      ].map((f, i) => (
                        <li key={i} className="flex items-center gap-2.5 text-[#E7D8C9] font-medium">
                          <Check className="w-4 h-4 text-accent shrink-0" />
                          {f.text}
                        </li>
                      ))}
                    </ul>
                    <div className="px-6 pb-5">
                      <p className="text-[10px] text-[#E7D8C9]/80 bg-accent/15 rounded-xl px-3 py-2 leading-relaxed border border-accent/20">
                        Same as Standard, plus implants & cosmetic treatments
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* CTA below tabs */}
          <div className="mt-10 sm:mt-14 flex flex-col sm:flex-row justify-center items-center gap-3 text-center">
            <Button 
              onClick={() => {
                setRecommendStep('form');
                setIsRecommendModalOpen(true);
              }}
              className="bg-[#4A3428] text-[#FFF8F0] dark:bg-[#FFF8F0] dark:text-[#4A3428] font-bold rounded-2xl px-7 py-5 btn-magnetic shadow-md cursor-pointer hover:bg-accent hover:text-white dark:hover:bg-[#4A3428] dark:hover:text-[#FFF8F0]"
            >
              Ask Us to Recommend a Plan
            </Button>
            <Link href="/contact" className="text-xs font-bold text-accent hover:underline flex items-center gap-1.5">
              <FileText className="w-4 h-4" /> Download Full Plan Guide (PDF)
            </Link>
          </div>
        </section>

        {/* 5. How to Join Timeline */}
        <section className="py-16 sm:py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-border/40 relative">
          <div className="text-center mb-12 sm:mb-20 space-y-3">
            <span className="text-[10px] font-bold tracking-widest text-accent uppercase">
              Enrollment Process
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground font-serif">
              How to Join — It's Simple
            </h2>
            <p className="text-xs md:text-sm text-muted-foreground font-sans">
              Getting started with a Fiji Dental Care membership plan takes just a few easy steps:
            </p>
          </div>

          {/* Timeline */}
          <div className="space-y-8 sm:space-y-12 relative before:absolute before:left-5 sm:before:left-6 before:top-3 before:bottom-3 before:w-[2px] before:bg-accent/25 font-sans">
            {steps.map((step, index) => (
              <motion.div 
                key={index}
                className="flex gap-4 sm:gap-8 relative items-start"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={fadeInVariants}
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-accent text-[#FFF8F0] dark:text-[#1A120B] font-bold text-xs sm:text-sm flex items-center justify-center shrink-0 border-4 border-[#FFF8F0] dark:border-[#1A120B] shadow-lg relative z-10 font-serif">
                  {step.num}
                </div>
                <div className="bg-[#F8F3EB]/40 dark:bg-[#2D2118]/25 border border-border rounded-2xl sm:rounded-3xl p-4 sm:p-6 flex-grow space-y-1.5 sm:space-y-2 shadow-sm hover:border-accent/20 transition-colors duration-300">
                  <h4 className="font-extrabold text-foreground text-xs sm:text-sm font-serif">Step {step.num}: {step.title}</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Good to know section exactly as requested */}
          <div className="mt-12 sm:mt-16 p-5 sm:p-8 rounded-[24px] sm:rounded-[32px] border border-border bg-[#FFF8F0] dark:bg-[#2D2118]/30 space-y-3 sm:space-y-4 text-xs text-muted-foreground leading-relaxed shadow-sm">
            <h4 className="font-extrabold text-foreground font-serif text-sm">Good to know:</h4>
            <ul className="space-y-2 sm:space-y-3 list-disc pl-4 font-sans text-xs">
              <li>Memberships are typically valid for 12 months from the date of enrollment, with renewal reminders sent before expiry.</li>
              <li>Family plans require all covered members to be registered at the time of enrollment (documentation such as ID proof may be requested).</li>
              <li>Membership benefits apply only to treatments availed at Fiji Dental Care and cannot be combined with certain other ongoing offers, unless stated otherwise.</li>
              <li>For any questions about your plan or to upgrade/downgrade a tier, simply speak to our front-desk team at your next visit.</li>
            </ul>
          </div>

          <div className="text-center mt-8 sm:mt-12 flex flex-wrap justify-center gap-4 font-sans text-xs font-bold uppercase tracking-wider">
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
        <section className="py-16 sm:py-24 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-border/40">
          <div className="text-center mb-10 sm:mb-16 space-y-3">
            <span className="text-[10px] font-bold tracking-widest text-accent uppercase">
              Financial Breakdown
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground font-serif">
              Sample Savings — What a Discount Looks Like
            </h2>
            <p className="text-xs text-muted-foreground leading-relaxed font-sans">
              (Based on tariff card pricing; for illustration on the website)
            </p>
            <p className="text-[10px] text-accent font-medium sm:hidden italic">← Swipe horizontally to view table →</p>
          </div>

          <div className="rounded-2xl sm:rounded-3xl border border-border bg-[#F8F3EB]/40 dark:bg-[#2D2118]/25 overflow-hidden shadow-sm">
            <div className="table-scroll-container">
              <table className="w-full text-left border-collapse text-xs md:text-sm font-sans min-w-[550px]">
                <thead>
                  <tr className="border-b border-border bg-[#F8F3EB]/80 dark:bg-[#2D2118]/80 text-foreground font-bold">
                    {sampleSavingsTable.headers.map((h, i) => (
                      <th key={i} className={`p-3.5 sm:p-4 md:p-5 ${i === 0 ? 'font-serif font-bold text-xs sm:text-sm' : ''}`}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60 text-muted-foreground">
                  {sampleSavingsTable.rows.map((row, idx) => (
                    <tr key={idx} className="hover:bg-[#F8F3EB]/35 dark:hover:bg-[#2D2118]/20 transition-all duration-350">
                      <td className="p-3.5 sm:p-4 md:p-5 font-medium text-foreground">{row[0]}</td>
                      <td className="p-3.5 sm:p-4 md:p-5">{row[1]}</td>
                      <td className="p-3.5 sm:p-4 md:p-5">{row[2]}</td>
                      <td className="p-3.5 sm:p-4 md:p-5 text-accent/90 font-semibold">{row[3]}</td>
                      <td className="p-3.5 sm:p-4 md:p-5 text-accent font-bold">{row[4]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 7. Terms Section */}
        <section className="py-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-6 md:p-8 rounded-[32px] border border-[#E7D8C9] bg-[#F8F3EB]/60 dark:bg-[#2D2118]/25 space-y-4 text-xs md:text-sm text-muted-foreground leading-relaxed shadow-sm">
            <h3 className="text-base font-extrabold text-[#2D2118] dark:text-[#FFF8F0] font-serif">Terms Applicable to All Plans</h3>
            <ul className="space-y-2 list-disc pl-4 font-sans text-xs sm:text-sm text-muted-foreground/90">
              {terms.map((term, i) => (
                <li key={i}>{term}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* 8. FAQs — Membership Plans */}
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

        {/* 9. Closing CTA Banner */}
        <section className="py-24 bg-[#2D2118] text-white border-t border-[#4A3428] relative overflow-hidden text-center">
          {/* Clinic Backdrop Image */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/IMG-20260718-WA0017.jpg.jpeg"
              alt="Fiji Dental Care Setup"
              fill
              className="object-cover object-center opacity-40 brightness-50"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#2D2118]/70 via-[#2D2118]/50 to-[#1A120B]/80" />
          </div>
          
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8">
            <h2 className="text-3xl md:text-6xl font-extrabold font-serif leading-tight">
              Start Saving on Your Family's Dental Care Today
            </h2>
            <p className="text-sm md:text-base text-[#E7D8C9]/85 max-w-xl mx-auto font-sans leading-relaxed">
              Speak to our team about which membership plan is right for you — no obligation, just honest guidance.
            </p>
            <div className="pt-4 font-sans flex flex-wrap justify-center items-center gap-4">
              <Link href="/appointment">
                <button className="bg-accent hover:bg-accent/90 text-[#1A120B] font-bold px-9 py-4 rounded-2xl text-sm transition-all duration-300 btn-magnetic shadow-lg shadow-accent/20">
                  Enroll in a Membership Plan
                </button>
              </Link>
              <Link href="/meet-the-doctor">
                <button className="border-2 border-[#E7D8C9] text-[#E7D8C9] hover:bg-[#E7D8C9] hover:text-[#2D2118] font-bold px-9 py-4 rounded-2xl text-sm flex items-center gap-2 transition-all duration-300">
                  Meet Dr. Ajila <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
            </div>
          </div>
        </section>

        {/* --- Innovative Plan Recommendation Modal --- */}
        <AnimatePresence>
          {isRecommendModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
              {/* Dark Espresso Glass Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsRecommendModalOpen(false)}
                className="fixed inset-0 bg-[#2D2118]/75 backdrop-blur-md z-0"
              />

              {/* Modal Container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                transition={{ type: 'spring', damping: 25, stiffness: 280 }}
                className="relative bg-[#FFF8F0] dark:bg-[#2D2118] border border-accent/25 rounded-3xl p-6 sm:p-8 max-w-lg w-full z-10 shadow-2xl max-h-[90vh] overflow-y-auto font-sans"
              >
                {/* Close Button */}
                <button
                  onClick={() => setIsRecommendModalOpen(false)}
                  className="absolute top-4 right-4 p-2 rounded-xl bg-background/50 border border-border text-foreground hover:text-accent transition-all cursor-pointer z-30"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>

                {recommendStep === 'form' ? (
                  <form onSubmit={handleSubmitRecommendation} className="space-y-6 text-left">
                    <div className="space-y-2">
                      <span className="text-[9px] font-bold tracking-widest text-accent uppercase bg-accent/15 px-3 py-1 rounded-full border border-accent/20 w-fit block">
                        Interactive Advisor
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground font-serif leading-snug">
                        Find Your Perfect Plan
                      </h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        Answer 3 quick questions about your dental needs to get an instant tailored recommendation from our MDS specialists.
                      </p>
                    </div>

                    <div className="space-y-4">
                      {/* Name & Phone */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-extrabold uppercase tracking-wide text-foreground/80">Full Name *</label>
                          <input
                            type="text"
                            required
                            placeholder="e.g., Rajesh Kumar"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full px-4 py-2.5 rounded-xl border border-border bg-[#F8F3EB]/40 dark:bg-[#1A120B]/40 focus:ring-1 focus:ring-accent focus:border-accent outline-none text-sm transition-all"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-extrabold uppercase tracking-wide text-foreground/80">WhatsApp / Phone *</label>
                          <input
                            type="tel"
                            required
                            placeholder="e.g., 9442157174"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className="w-full px-4 py-2.5 rounded-xl border border-border bg-[#F8F3EB]/40 dark:bg-[#1A120B]/40 focus:ring-1 focus:ring-accent focus:border-accent outline-none text-sm transition-all"
                          />
                        </div>
                      </div>

                      {/* Question 1: Coverage */}
                      <div className="space-y-2">
                        <label className="text-[10px] font-extrabold uppercase tracking-wide text-foreground/80">1. Who is this plan for?</label>
                        <div className="grid grid-cols-2 gap-3">
                          <button
                            type="button"
                            onClick={() => setFormData({ ...formData, coverage: 'individual' })}
                            className={`p-3.5 rounded-2xl border text-center transition-all cursor-pointer ${
                              formData.coverage === 'individual'
                                ? 'border-accent bg-[#4A3428] text-white'
                                : 'border-border bg-transparent text-muted-foreground hover:bg-[#F8F3EB]/40'
                            }`}
                          >
                            <span className="block font-bold text-sm">Just Myself</span>
                            <span className="text-[9px] opacity-75">Individual Plan</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setFormData({ ...formData, coverage: 'family' })}
                            className={`p-3.5 rounded-2xl border text-center transition-all cursor-pointer ${
                              formData.coverage === 'family'
                                ? 'border-accent bg-[#4A3428] text-white'
                                : 'border-border bg-transparent text-muted-foreground hover:bg-[#F8F3EB]/40'
                            }`}
                          >
                            <span className="block font-bold text-sm">My Family</span>
                            <span className="text-[9px] opacity-75">Up to 4 Members</span>
                          </button>
                        </div>
                      </div>

                      {/* Question 2: Age Bracket */}
                      {formData.coverage === 'individual' && (
                        <div className="space-y-2">
                          <label className="text-[10px] font-extrabold uppercase tracking-wide text-foreground/80">2. Select age bracket:</label>
                          <div className="grid grid-cols-2 gap-3">
                            <button
                              type="button"
                              onClick={() => setFormData({ ...formData, ageBracket: 'adult' })}
                              className={`p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                                formData.ageBracket === 'adult'
                                  ? 'border-accent bg-[#4A3428] text-white'
                                  : 'border-border bg-transparent text-muted-foreground hover:bg-[#F8F3EB]/40'
                              }`}
                            >
                              <span className="block font-bold text-sm">Adult (18 - 60)</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setFormData({ ...formData, ageBracket: 'senior' })}
                              className={`p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                                formData.ageBracket === 'senior'
                                  ? 'border-accent bg-[#4A3428] text-white'
                                  : 'border-border bg-transparent text-muted-foreground hover:bg-[#F8F3EB]/40'
                              }`}
                            >
                              <span className="block font-bold text-sm">Senior (60+)</span>
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Question 3: Concern */}
                      <div className="space-y-2">
                        <label className="text-[10px] font-extrabold uppercase tracking-wide text-foreground/80">
                          {formData.coverage === 'individual' ? '3. What is your primary dental concern?' : '2. What is your family\'s primary dental concern?'}
                        </label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                          {([
                            'Routine checkups & cleaning',
                            'Dental Implants / Missing Teeth',
                            'Full Dentures / Reconstruction',
                            'Veneers & Cosmetic Makeover',
                          ]).map((item) => (
                            <button
                              key={item}
                              type="button"
                              onClick={() => setFormData({ ...formData, concern: item })}
                              className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                                formData.concern === item
                                  ? 'border-accent bg-accent/15 text-accent font-bold'
                                  : 'border-border bg-[#F8F3EB]/25 text-muted-foreground hover:bg-[#F8F3EB]/40'
                              }`}
                            >
                              {item}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <Button
                      type="submit"
                      disabled={isSubmitting || !formData.name || !formData.phone}
                      className="w-full py-5 bg-[#4A3428] hover:bg-[#6B4F3F] text-white rounded-2xl font-bold flex items-center justify-center gap-2 cursor-pointer shadow-lg disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" /> Submitting Request...
                        </>
                      ) : (
                        <>
                          Get Plan Recommendation
                        </>
                      )}
                    </Button>
                  </form>
                ) : (
                  <div className="space-y-6 text-center py-4 font-sans">
                    <div className="w-14 h-14 bg-emerald-500/10 border border-emerald-500/25 rounded-full flex items-center justify-center mx-auto text-emerald-600 dark:text-emerald-500">
                      <Check className="w-7 h-7" />
                    </div>

                    <div className="space-y-2">
                      <span className="text-[9px] font-bold tracking-widest text-emerald-600 dark:text-emerald-500 uppercase bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20 w-fit mx-auto block">
                        Analysis Complete
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold text-foreground font-serif">Plan Recommended!</h3>
                    </div>

                    {/* Recommendation Card */}
                    <div className="p-5 rounded-2xl border border-accent/20 bg-accent/5 space-y-3 text-left">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold tracking-wider text-accent uppercase">Recommended Choice</span>
                        <Crown className="w-4 h-4 text-accent" />
                      </div>
                      <h4 className="font-extrabold text-[#2D2118] dark:text-[#FFF8F0] text-lg font-serif">
                        {getRecommendation().planName}
                      </h4>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {getRecommendation().description}
                      </p>
                    </div>

                    <p className="text-xs text-muted-foreground leading-relaxed max-w-sm mx-auto">
                      Your query has been logged. Dr. Ajila's clinical panel coordinator will call or WhatsApp you at <strong className="text-foreground">{formData.phone}</strong> shortly to finalize your setup and activate your member benefits!
                    </p>

                    <Button
                      onClick={() => setIsRecommendModalOpen(false)}
                      className="w-full py-4.5 bg-[#4A3428] hover:bg-[#6B4F3F] text-white rounded-2xl font-bold cursor-pointer shadow-md"
                    >
                      Got it, Thank you!
                    </Button>
                  </div>
                )}
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </article>
    </>
  );
}
export const dynamic = 'force-static';
