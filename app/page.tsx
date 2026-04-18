'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import Link from 'next/link';

/* ════════════════════════════════════════════════════
   TYPES
════════════════════════════════════════════════════ */
interface Slide {
  headline: string;
  sub: string;
  tag: string;
  img: string;
  cta: string;
}

interface StatItem {
  value: string;
  label: string;
}

interface ProductCategory {
  icon: React.ReactNode;
  title: string;
  desc: string;
  items: string[];
  img: string;
  delay: number;
}

interface WhyItem {
  icon: React.ReactNode;
  title: string;
  desc: string;
}

interface IndustryItem {
  icon: React.ReactNode;
  title: string;
  desc: string;
}

/* ════════════════════════════════════════════════════
   SHARED HOOK
════════════════════════════════════════════════════ */
function useReveal(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px 0px' });
  return { ref, visible: isInView };
}

/* ════════════════════════════════════════════════════
   HERO CAROUSEL DATA
════════════════════════════════════════════════════ */
const SLIDES: Slide[] = [
  {
    tag: 'Home & Commercial Solutions',
    headline: 'Reliable Products\nfor Every Space',
    sub: 'From appliances to cooling systems — Quick Clean delivers quality products built for efficiency and lasting performance across UAE homes and businesses.',
    img: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?q=80&w=2070&auto=format&fit=crop',
    cta: 'Explore Products',
  },
  {
    tag: 'Professional Car Wash Equipment',
    headline: 'Power Your\nWash Station',
    sub: 'Professional-grade car wash machines and cleaning systems trusted by service stations and garages across the UAE.',
    img: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?q=80&w=2070&auto=format&fit=crop',
    cta: 'View Equipment',
  },
  {
    tag: 'Cooling & Refrigeration',
    headline: 'Stay Cool.\nStay Efficient.',
    sub: 'Advanced air cooling and refrigeration units designed for the UAE climate — ideal for commercial and industrial environments.',
    img: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?q=80&w=2070&auto=format&fit=crop',
    cta: 'See Solutions',
  },
];

/* ════════════════════════════════════════════════════
   HERO CAROUSEL
════════════════════════════════════════════════════ */
function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback((index: number, dir: number) => {
    setDirection(dir);
    setCurrent(index);
  }, []);

  const next = useCallback(() => {
    goTo((current + 1) % SLIDES.length, 1);
  }, [current, goTo]);

  const prev = useCallback(() => {
    goTo((current - 1 + SLIDES.length) % SLIDES.length, -1);
  }, [current, goTo]);

  useEffect(() => {
    timerRef.current = setInterval(next, 6000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [next]);

  const slide = SLIDES[current];

  const variants = {
    enter: (d: number) => ({ x: d * 80, opacity: 0, scale: 1.02 }),
    center: { x: 0, opacity: 1, scale: 1 },
    exit: (d: number) => ({ x: d * -80, opacity: 0, scale: 0.98 }),
  };

  return (
    <section className="relative w-full h-[92vh] bg-[#060F1E] overflow-hidden">
      {/* Background image */}
      <AnimatePresence custom={direction} mode="sync">
        <motion.div
          key={`bg-${current}`}
          className="absolute inset-0"
          initial={{ scale: 1.08, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.96, opacity: 0 }}
          transition={{ duration: 1.1, ease: 'easeInOut' }}
        >
          <img
            src={slide.img}
            alt={slide.headline}
            className="w-full h-full object-cover"
          />
        </motion.div>
      </AnimatePresence>

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#040D1E]/95 via-[#040D1E]/70 to-transparent z-10" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#040D1E]/60 via-transparent to-transparent z-10" />

      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-blue-500 via-blue-400 to-transparent z-20" />

      {/* Content */}
      <div className="relative z-20 h-full flex flex-col justify-end px-6 lg:px-16 pb-28 max-w-6xl">
        <AnimatePresence custom={direction} mode="wait">
          <motion.div
            key={`content-${current}`}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <p className="text-blue-400 text-xs font-bold uppercase tracking-[0.35em] mb-4">
              {slide.tag}
            </p>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.07] tracking-tighter mb-6 max-w-3xl whitespace-pre-line">
              {slide.headline}
            </h1>
            <p className="text-gray-300 text-base md:text-lg max-w-xl leading-relaxed mb-10">
              {slide.sub}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact">
                <span className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3.5 rounded-full text-sm font-bold uppercase tracking-widest transition-all duration-300 shadow-[0_0_24px_rgba(37,99,235,0.4)] hover:shadow-[0_0_32px_rgba(37,99,235,0.6)] cursor-pointer inline-block">
                  {slide.cta}
                </span>
              </Link>
              <Link href="/about">
                <span className="border border-white/30 backdrop-blur-sm text-white px-8 py-3.5 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-white/10 transition-all duration-300 cursor-pointer inline-block">
                  About Us
                </span>
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-10 right-12 z-20 flex items-center gap-3">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i, i > current ? 1 : -1)}
            className={`transition-all duration-500 rounded-full ${
              i === current
                ? 'w-8 h-2 bg-blue-400'
                : 'w-2 h-2 bg-white/30 hover:bg-white/60'
            }`}
          />
        ))}
      </div>

      {/* Prev / Next */}
      <button
        onClick={prev}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/15 transition-all duration-300"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>
      <button
        onClick={next}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/15 transition-all duration-300"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>

      {/* Group badge */}
      {/* <div className="absolute top-8 right-12 z-20">
        <div className="bg-white/8 backdrop-blur-md border border-white/10 rounded-2xl px-5 py-3 text-center">
          <p className="text-[9px] text-blue-300 uppercase tracking-widest font-bold">Part of</p>
          <p className="text-white text-xs font-bold mt-0.5">Yasil Energy Group</p>
        </div>
      </div> */}
    </section>
  );
}

/* ════════════════════════════════════════════════════
   STATS / TRUST BAR
════════════════════════════════════════════════════ */
const STATS: StatItem[] = [
  { value: '500+', label: 'Products Supplied' },
  { value: 'UAE', label: 'Wide Coverage' },
  { value: '3', label: 'Product Categories' },
  { value: '100%', label: 'Quality Committed' },
];

function StatsBar() {
  return (
    <section className="bg-[#0A1628] border-b border-blue-900/40 py-8 px-6 lg:px-16">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
        {STATS.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="text-center"
          >
            <p className="text-3xl font-extrabold text-white tracking-tight">{s.value}</p>
            <p className="text-[10px] text-blue-300/70 uppercase tracking-widest font-bold mt-1">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════
   ABOUT STRIP
════════════════════════════════════════════════════ */
function AboutStrip() {
  const { ref, visible } = useReveal(0.1);
  return (
    <section className="py-28 px-6 lg:px-16 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, x: -40 }}
          animate={visible ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <p className="text-blue-600 text-xs font-bold uppercase tracking-[0.3em] mb-4">Who We Are</p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#0A1628] leading-tight tracking-tight mb-6">
            UAE's Trusted<br />
            <span className="text-blue-600">Trading Partner</span>
          </h2>
          <p className="text-gray-500 text-base leading-relaxed mb-6">
            Quick Clean General Trading L.L.C – O.P.C is a UAE-based company under Yasil Energy Group, specializing in supplying high-demand household and commercial products across the region.
          </p>
          <p className="text-gray-500 text-base leading-relaxed mb-10">
            With a focus on quality, reliability, and customer satisfaction, we serve homes, businesses, automotive service centers, and commercial facilities with products that perform.
          </p>
          <Link href="/about">
            <span className="inline-flex items-center gap-2 bg-[#0A1628] hover:bg-blue-700 text-white px-8 py-3.5 rounded-full text-sm font-bold uppercase tracking-widest transition-all duration-300 cursor-pointer">
              Learn More
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </span>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={visible ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="grid grid-cols-2 gap-4"
        >
          {[
            { label: 'Quality Products', icon: '✦', color: 'bg-blue-50 border-blue-100' },
            { label: 'Reliable Supply', icon: '◈', color: 'bg-slate-50 border-slate-100' },
            { label: 'Competitive Pricing', icon: '◉', color: 'bg-blue-50 border-blue-100' },
            { label: 'Customer-Focused', icon: '⬡', color: 'bg-slate-50 border-slate-100' },
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -4, scale: 1.02 }}
              transition={{ duration: 0.2 }}
              className={`${item.color} border rounded-2xl p-6 flex flex-col gap-3`}
            >
              <span className="text-blue-600 text-xl">{item.icon}</span>
              <p className="text-[#0A1628] font-bold text-sm leading-snug">{item.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════
   PRODUCT CATEGORIES
════════════════════════════════════════════════════ */
const PRODUCTS: ProductCategory[] = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    ),
    title: 'Home & Electronics',
    desc: 'Appliances and electronic products that power everyday life — from essential household items to modern consumer electronics.',
    items: ['Household appliances', 'Consumer electronics', 'Everyday utility products', 'Kitchen & home essentials'],
    img: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?q=80&w=800&auto=format&fit=crop',
    delay: 0,
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M3 12h18M3 6h18M3 18h18" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
    title: 'Car Wash & Cleaning',
    desc: 'Professional cleaning systems and car wash equipment built for service stations, garages, and commercial facilities.',
    items: ['Professional car wash machines', 'High-pressure cleaning systems', 'Service station equipment', 'Industrial cleaning tools'],
    img: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?q=80&w=800&auto=format&fit=crop',
    delay: 0.12,
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
        <circle cx="12" cy="12" r="4" />
      </svg>
    ),
    title: 'Cooling & Refrigeration',
    desc: 'Efficient temperature control solutions for the UAE climate — from commercial air cooling to industrial refrigeration units.',
    items: ['Air cooling systems', 'Commercial refrigeration', 'Temperature control units', 'Industrial cooling solutions'],
    img: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?q=80&w=800&auto=format&fit=crop',
    delay: 0.24,
  },
];

function ProductsSection() {
  const { ref, visible } = useReveal(0.1);
  return (
    <section className="bg-[#F0F4FF] py-28 px-6 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="text-blue-600 text-xs font-bold uppercase tracking-[0.3em] mb-3">What We Offer</p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#0A1628] tracking-tight">
            Our Product<br /><span className="text-blue-500">Categories</span>
          </h2>
          <p className="text-gray-500 mt-5 max-w-2xl text-base leading-relaxed">
            Three focused categories, each built around reliability and performance for UAE homes and businesses.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {PRODUCTS.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: p.delay, duration: 0.65 }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500 group cursor-pointer"
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={p.img}
                  alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/90 via-[#0A1628]/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                <div className="absolute bottom-5 left-6 text-blue-300">{p.icon}</div>
              </div>

              {/* Body */}
              <div className="p-7">
                <h3 className="text-lg font-extrabold text-[#0A1628] tracking-tight mb-3">{p.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-5">{p.desc}</p>
                <div className="space-y-2">
                  {p.items.map((item, j) => (
                    <div key={j} className="flex items-center gap-2.5 text-sm text-gray-600">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════
   WHY CHOOSE US — BENTO GRID
════════════════════════════════════════════════════ */
const WHY_ITEMS: WhyItem[] = [
  { icon: '◈', title: 'Quality Products', desc: 'Every product in our catalog meets rigorous quality standards, selected for durability and performance.' },
  { icon: '⬡', title: 'Reliable Supply Chain', desc: 'Consistent availability and on-time delivery thanks to our established supply network.' },
  { icon: '◉', title: 'Competitive Pricing', desc: 'Business-friendly pricing that makes quality accessible without compromise.' },
  { icon: '✦', title: 'Customer-Focused Service', desc: 'Dedicated support to ensure you always find the right product for your specific needs.' },
];

function WhyChooseUs() {
  const { ref, visible } = useReveal(0.1);
  return (
    <section className="py-28 px-6 lg:px-16 max-w-7xl mx-auto">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 24 }}
        animate={visible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="mb-16"
      >
        <p className="text-blue-600 text-xs font-bold uppercase tracking-[0.3em] mb-3">The Quick Clean Edge</p>
        <h2 className="text-4xl md:text-5xl font-extrabold text-[#0A1628] tracking-tight">
          Why Choose<br /><span className="text-blue-500">Quick Clean</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {WHY_ITEMS.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ delay: i * 0.1, duration: 0.6 }}
            whileHover={{ y: -5, scale: 1.02 }}
            className="bg-[#F0F4FF] rounded-3xl p-8 flex flex-col gap-4 cursor-pointer group transition-all duration-300 hover:bg-blue-600"
          >
            <span className="text-2xl text-blue-600 group-hover:text-white transition-colors duration-300">
              {item.icon}
            </span>
            <h3 className="text-base font-extrabold text-[#0A1628] group-hover:text-white transition-colors duration-300 tracking-tight">
              {item.title}
            </h3>
            <p className="text-sm text-gray-500 group-hover:text-blue-100 transition-colors duration-300 leading-relaxed">
              {item.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════
   INDUSTRIES SERVED
════════════════════════════════════════════════════ */
const INDUSTRIES: IndustryItem[] = [
  { icon: '🏠', title: 'Households', desc: 'Reliable appliances and cooling products for modern UAE homes.' },
  { icon: '🏪', title: 'Retail Businesses', desc: 'Quality trading solutions that keep shops stocked and customers satisfied.' },
  { icon: '🚗', title: 'Automotive Centers', desc: 'Professional car wash machines for service stations and garages.' },
  { icon: '🏢', title: 'Commercial Facilities', desc: 'Industrial cooling and maintenance products for large-scale operations.' },
];

function IndustriesSection() {
  const { ref, visible } = useReveal(0.1);
  return (
    <section className="bg-[#0A1628] py-28 px-6 lg:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="text-blue-400 text-xs font-bold uppercase tracking-[0.3em] mb-3">Sectors We Serve</p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Who We<br /><span className="text-blue-400">Serve</span>
          </h2>
          <p className="text-gray-400 mt-5 max-w-xl text-base leading-relaxed">
            From individual households to large commercial operations, Quick Clean products are built for every environment.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {INDUSTRIES.map((ind, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.65 }}
              whileHover={{ y: -6 }}
              className="border border-blue-900/50 hover:border-blue-500/50 rounded-3xl p-8 flex flex-col gap-4 transition-all duration-400 cursor-pointer group hover:bg-blue-950/50"
            >
              <span className="text-3xl">{ind.icon}</span>
              <h3 className="text-base font-extrabold text-white group-hover:text-blue-300 transition-colors tracking-tight">
                {ind.title}
              </h3>
              <p className="text-sm text-gray-500 group-hover:text-gray-400 transition-colors leading-relaxed">
                {ind.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════
   CTA SECTION
════════════════════════════════════════════════════ */
function CTASection() {
  return (
    <section className="relative py-28 px-6 lg:px-16 overflow-hidden bg-white">
      {/* Decorative circles */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-50 rounded-full opacity-60" />
      <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-blue-100/40 rounded-full" />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-blue-600 text-xs font-bold uppercase tracking-[0.3em] mb-4">Ready to Begin?</p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#0A1628] tracking-tight mb-6">
            Looking for Reliable<br />
            <span className="text-blue-600">Products?</span>
          </h2>
          <p className="text-gray-500 text-base max-w-xl mx-auto leading-relaxed mb-12">
            Get in touch with Quick Clean to find the right appliances, cleaning equipment, or cooling solutions for your home or business.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact">
              <motion.span
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="bg-blue-600 hover:bg-blue-500 text-white px-10 py-4 rounded-full text-sm font-bold uppercase tracking-widest transition-colors shadow-[0_0_28px_rgba(37,99,235,0.3)] hover:shadow-[0_0_36px_rgba(37,99,235,0.5)] cursor-pointer inline-block"
              >
                Contact Us
              </motion.span>
            </Link>
            <Link href="/about">
              <motion.span
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="border-2 border-[#0A1628] text-[#0A1628] hover:bg-[#0A1628] hover:text-white px-10 py-4 rounded-full text-sm font-bold uppercase tracking-widest transition-all duration-300 cursor-pointer inline-block"
              >
                Learn About Us
              </motion.span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}



/* ════════════════════════════════════════════════════
   PAGE EXPORT
════════════════════════════════════════════════════ */
export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900 selection:bg-blue-600 selection:text-white">
      <HeroCarousel />
      <StatsBar />
      <AboutStrip />
      <ProductsSection />
      <WhyChooseUs />
      <IndustriesSection />
      <CTASection />
    </main>
  );
}