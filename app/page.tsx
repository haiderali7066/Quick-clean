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
  ctaLink: string;
}

interface StatItem {
  value: string;
  label: string;
}

interface Product {
  category: 'Top Load' | 'Front Load' | 'Dryer' | 'Accessory';
  title: string;
  desc: string;
  capacity?: string;
  rpm?: string;
  coins?: string;
  times?: { label: string; value: string }[];
  badge?: string;
  img: string;
}

interface TestimonialItem {
  name: string;
  role: string;
  text: string;
  rating: number;
  initials: string;
  color: string;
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
    tag: 'Commercial Laundry Solutions',
    headline: 'Coin-Operated\nLaundry Machines',
    sub: 'Professional-grade vending washing machines for laundromats, apartments, gyms, and commercial facilities across the UAE.',
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=2070&auto=format&fit=crop',
    cta: 'View Products',
    ctaLink: '/products',
  },
  {
    tag: 'Top & Front Load Machines',
    headline: 'Built for\nHeavy-Duty Use',
    sub: 'From compact 6kg units to heavy-duty 12kg machines — our coin-operated washers deliver consistent results, every cycle.',
    img: 'https://images.unsplash.com/photo-1545173168-9f1947eebb7f?q=80&w=2070&auto=format&fit=crop',
    cta: 'Explore Range',
    ctaLink: '/products',
  },
  {
    tag: 'Dryers & Accessories',
    headline: 'Complete Laundry\nEcosystem',
    sub: 'Coin-operated dryers, multi-coin acceptors, and custom stands — everything you need to set up a fully operational laundry station.',
    img: 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?q=80&w=2070&auto=format&fit=crop',
    cta: 'See Accessories',
    ctaLink: '/products',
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

      <div className="absolute inset-0 bg-gradient-to-r from-[#040D1E]/95 via-[#040D1E]/70 to-transparent z-10" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#040D1E]/60 via-transparent to-transparent z-10" />
      <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-blue-500 via-blue-400 to-transparent z-20" />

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
              <Link href={slide.ctaLink}>
                <span className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3.5 rounded-full text-sm font-bold uppercase tracking-widest transition-all duration-300 shadow-[0_0_24px_rgba(37,99,235,0.4)] hover:shadow-[0_0_32px_rgba(37,99,235,0.6)] cursor-pointer inline-block">
                  {slide.cta}
                </span>
              </Link>
              <Link href="/contact">
                <span className="border border-white/30 backdrop-blur-sm text-white px-8 py-3.5 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-white/10 transition-all duration-300 cursor-pointer inline-block">
                  Get a Quote
                </span>
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="absolute bottom-10 right-12 z-20 flex items-center gap-3">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i, i > current ? 1 : -1)}
            className={`transition-all duration-500 rounded-full ${
              i === current ? 'w-8 h-2 bg-blue-400' : 'w-2 h-2 bg-white/30 hover:bg-white/60'
            }`}
          />
        ))}
      </div>

      <button
        onClick={prev}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/15 transition-all duration-300"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6" /></svg>
      </button>
      <button
        onClick={next}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/15 transition-all duration-300"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6" /></svg>
      </button>
    </section>
  );
}

/* ════════════════════════════════════════════════════
   STATS BAR
════════════════════════════════════════════════════ */
const STATS: StatItem[] = [
  { value: '9+', label: 'Machine Models' },
  { value: 'UAE', label: 'Wide Coverage' },
  { value: '3-Coin', label: 'Control System' },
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
            UAE's Premier<br />
            <span className="text-blue-600">Vending Laundry</span><br />
            Machine Supplier
          </h2>
          <p className="text-gray-500 text-base leading-relaxed mb-6">
            Quick Clean General Trading L.L.C – O.P.C is a UAE-based company under Yasil Energy Group, specializing in supplying coin-operated washing machines and laundry equipment for commercial and residential use across the region.
          </p>
          <p className="text-gray-500 text-base leading-relaxed mb-10">
            From compact 6kg front-loaders to heavy-duty 12kg top-load machines, our range covers every laundry setup — laundromats, apartment complexes, gyms, hotels, and service centers.
          </p>
          <Link href="/about">
            <span className="inline-flex items-center gap-2 bg-[#0A1628] hover:bg-blue-700 text-white px-8 py-3.5 rounded-full text-sm font-bold uppercase tracking-widest transition-all duration-300 cursor-pointer">
              Learn More
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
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
            { label: 'Coin-Operated', icon: '🪙', desc: '3-coin control system for effortless self-service', color: 'bg-blue-50 border-blue-100' },
            { label: 'Top & Front Load', icon: '🔄', desc: 'Full range of load types for every installation', color: 'bg-slate-50 border-slate-100' },
            { label: 'Multiple Capacities', icon: '⚖️', desc: '6kg, 8kg, and 12kg options available', color: 'bg-blue-50 border-blue-100' },
            { label: 'Dryers & Accessories', icon: '🌀', desc: 'Complete ecosystem — washers, dryers, and stands', color: 'bg-slate-50 border-slate-100' },
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -4, scale: 1.02 }}
              transition={{ duration: 0.2 }}
              className={`${item.color} border rounded-2xl p-6 flex flex-col gap-2`}
            >
              <span className="text-2xl">{item.icon}</span>
              <p className="text-[#0A1628] font-bold text-sm leading-snug">{item.label}</p>
              <p className="text-gray-400 text-xs leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════
   PRODUCTS SECTION
════════════════════════════════════════════════════ */
const FEATURED_PRODUCTS: Product[] = [
  {
    category: 'Top Load',
    title: '12 Kg Top Load Washing Machine',
    desc: 'Heavy-duty 12kg capacity top load vending washing machine, perfect for commercial applications.',
    capacity: '12 Kg',
    coins: '3/Coin Control',
    times: [
      { label: 'Quick Wash', value: '23 min' },
      { label: 'Standard', value: '34 min' },
      { label: 'Heavy Wash', value: '45 min' },
    ],
    img: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?q=80&w=800&auto=format&fit=crop',
    badge: 'Best Seller',
  },
  {
    category: 'Front Load',
    title: '12 Kg Front Load Washing Machine',
    desc: 'Professional 12kg capacity front load vending washing machine with high spin speed for better results.',
    capacity: '12 Kg',
    rpm: '1200 RPM',
    coins: '3/Coin Control',
    times: [
      { label: 'Quick Wash', value: '25 min' },
      { label: 'Standard', value: '35 min' },
      { label: 'Heavy Wash', value: '45 min' },
    ],
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800&auto=format&fit=crop',
    badge: 'Popular',
  },
  {
    category: 'Front Load',
    title: '8 Kg Front Load Washing Machine',
    desc: 'Versatile 8kg capacity front load vending washing machine suitable for various applications.',
    capacity: '8 Kg',
    rpm: '1200 RPM',
    coins: '3/Coin Control',
    times: [
      { label: 'Quick Wash', value: '25 min' },
      { label: 'Standard', value: '35 min' },
      { label: 'Heavy Wash', value: '45 min' },
    ],
    img: 'https://images.unsplash.com/photo-1545173168-9f1947eebb7f?q=80&w=800&auto=format&fit=crop',
  },
  {
    category: 'Dryer',
    title: '7 kg Coin Operated Front Load Dryer',
    desc: 'Energy-efficient 7kg capacity front load coin operated dryer with electronic control system.',
    capacity: '7 Kg',
    coins: 'Electronic/3 Coin',
    img: 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?q=80&w=800&auto=format&fit=crop',
    badge: 'New',
  },
  {
    category: 'Top Load',
    title: '6 Kg Top Load Washing Machine',
    desc: 'Space-efficient 6kg capacity top load vending washing machine for smaller installations.',
    capacity: '6 Kg',
    coins: '3 Coin Control',
    times: [
      { label: 'Quick Wash', value: '23 min' },
      { label: 'Standard', value: '34 min' },
      { label: 'Heavy Wash', value: '45 min' },
    ],
    img: 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?q=80&w=800&auto=format&fit=crop',
  },
  {
    category: 'Accessory',
    title: 'Multi Coin Acceptor with Time Control',
    desc: 'Advanced multi-coin acceptor compatible with all kinds of coins and tokens, featuring CPU program control.',
    coins: 'Coins / Tokens',
    img: 'https://images.unsplash.com/photo-1518458028785-8fbcd101ebb9?q=80&w=800&auto=format&fit=crop',
  },
];

const CATEGORY_COLORS: Record<string, string> = {
  'Top Load': 'bg-blue-600',
  'Front Load': 'bg-indigo-600',
  'Dryer': 'bg-orange-500',
  'Accessory': 'bg-emerald-600',
};

function ProductsSection() {
  const { ref, visible } = useReveal(0.1);
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const filters = ['All', 'Top Load', 'Front Load', 'Dryer', 'Accessory'];

  const filtered = activeFilter === 'All'
    ? FEATURED_PRODUCTS
    : FEATURED_PRODUCTS.filter(p => p.category === activeFilter);

  return (
    <section className="bg-[#F0F4FF] py-28 px-6 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <p className="text-blue-600 text-xs font-bold uppercase tracking-[0.3em] mb-3">What We Offer</p>
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#0A1628] tracking-tight">
              Our Products
            </h2>
            <p className="text-gray-500 mt-4 max-w-xl text-base leading-relaxed">
              Professional coin-operated laundry machines built for commercial performance and self-service convenience.
            </p>
          </div>
          <Link href="/products">
            <span className="inline-flex items-center gap-2 border-2 border-[#0A1628] text-[#0A1628] hover:bg-[#0A1628] hover:text-white px-7 py-3 rounded-full text-sm font-bold uppercase tracking-widest transition-all duration-300 cursor-pointer whitespace-nowrap">
              View All Products
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </span>
          </Link>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-10">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
                activeFilter === f
                  ? 'bg-blue-600 text-white shadow-[0_0_16px_rgba(37,99,235,0.35)]'
                  : 'bg-white text-gray-500 hover:bg-blue-50 border border-gray-200'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <motion.div
                key={p.title}
                layout
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.07, duration: 0.5 }}
                whileHover={{ y: -6 }}
                className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500 group cursor-pointer"
              >
                {/* Image */}
                <div className="relative h-52 overflow-hidden bg-gray-100">
                  <img
                    src={p.img}
                    alt={p.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/80 via-[#0A1628]/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                  {/* Category badge */}
                  <span className={`absolute top-4 left-4 ${CATEGORY_COLORS[p.category]} text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full`}>
                    {p.category}
                  </span>
                  {/* Best-seller badge */}
                  {p.badge && (
                    <span className="absolute top-4 right-4 bg-white/90 text-[#0A1628] text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                      {p.badge}
                    </span>
                  )}
                </div>

                {/* Body */}
                <div className="p-7">
                  <h3 className="text-base font-extrabold text-[#0A1628] tracking-tight mb-2">{p.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed mb-5">{p.desc}</p>

                  {/* Specs */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {p.capacity && (
                      <span className="bg-blue-50 text-blue-700 text-xs font-bold px-3 py-1 rounded-full border border-blue-100">
                        {p.capacity}
                      </span>
                    )}
                    {p.coins && (
                      <span className="bg-slate-50 text-slate-700 text-xs font-bold px-3 py-1 rounded-full border border-slate-200">
                        🪙 {p.coins}
                      </span>
                    )}
                    {p.rpm && (
                      <span className="bg-indigo-50 text-indigo-700 text-xs font-bold px-3 py-1 rounded-full border border-indigo-100">
                        {p.rpm}
                      </span>
                    )}
                  </div>

                  {/* Wash times */}
                  {p.times && (
                    <div className="border-t border-gray-100 pt-4 mb-5">
                      <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest mb-3">Wash Times</p>
                      <div className="grid grid-cols-3 gap-2">
                        {p.times.map((t, j) => (
                          <div key={j} className="bg-gray-50 rounded-xl p-2.5 text-center">
                            <p className="text-xs font-bold text-[#0A1628]">{t.value}</p>
                            <p className="text-[9px] text-gray-400 mt-0.5 leading-tight">{t.label}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <Link href="/products">
                    <span className="flex items-center gap-2 text-blue-600 hover:text-blue-800 text-sm font-bold transition-colors group/btn cursor-pointer">
                      View Details
                      <svg className="group-hover/btn:translate-x-1 transition-transform" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                    </span>
                  </Link>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* View More CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-14 text-center"
        >
          <Link href="/products">
            <motion.span
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="bg-blue-600 hover:bg-blue-500 text-white px-10 py-4 rounded-full text-sm font-bold uppercase tracking-widest transition-colors shadow-[0_0_28px_rgba(37,99,235,0.3)] hover:shadow-[0_0_36px_rgba(37,99,235,0.5)] cursor-pointer inline-flex items-center gap-3"
            >
              Browse All Products
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </motion.span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════
   WHY CHOOSE US
════════════════════════════════════════════════════ */
function WhyChooseUs() {
  const { ref, visible } = useReveal(0.1);
  const items = [
    { icon: '🪙', title: 'Coin-Operated Convenience', desc: 'Built-in 3-coin control systems with LED displays for fully self-service, cashless laundry experiences.' },
    { icon: '⚙️', title: 'Commercial-Grade Build', desc: 'Heavy-duty components engineered for continuous use — designed to handle the demands of commercial laundry.' },
    { icon: '📏', title: 'Multiple Capacities', desc: 'From compact 6kg to heavy-duty 12kg, we have the right machine for every installation size.' },
    { icon: '🤝', title: 'End-to-End Supply', desc: 'Machines, dryers, coin acceptors, and stands — everything you need from one reliable UAE supplier.' },
  ];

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
        {items.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ delay: i * 0.1, duration: 0.6 }}
            whileHover={{ y: -5, scale: 1.02 }}
            className="bg-[#F0F4FF] rounded-3xl p-8 flex flex-col gap-4 cursor-pointer group transition-all duration-300 hover:bg-blue-600"
          >
            <span className="text-3xl">{item.icon}</span>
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
function IndustriesSection() {
  const { ref, visible } = useReveal(0.1);
  const industries = [
    { icon: '🏪', title: 'Laundromats', desc: 'Self-service laundromat setups powered by our coin-operated washers and dryers.' },
    { icon: '🏢', title: 'Apartment Complexes', desc: 'Shared laundry rooms for residential buildings — efficient, coin-operated, and low-maintenance.' },
    { icon: '🏨', title: 'Hotels & Hostels', desc: 'Guest laundry facilities that run themselves, reducing staff workload and costs.' },
    { icon: '🏋️', title: 'Gyms & Clubs', desc: 'On-site laundry solutions for sports centers and fitness clubs.' },
  ];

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
            Our vending laundry machines are deployed across a wide range of commercial and residential environments throughout the UAE.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {industries.map((ind, i) => (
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
              <h3 className="text-base font-extrabold text-white group-hover:text-blue-300 transition-colors tracking-tight">{ind.title}</h3>
              <p className="text-sm text-gray-500 group-hover:text-gray-400 transition-colors leading-relaxed">{ind.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════
   TESTIMONIALS
════════════════════════════════════════════════════ */
const TESTIMONIALS: TestimonialItem[] = [
  {
    name: 'Ahmed Al Rashid',
    role: 'Laundromat Owner, Dubai',
    text: 'We installed 8 of Quick Clean\'s 12kg top-load machines in our laundromat and the results have been outstanding. The 3-coin control is reliable, customers love the LED display, and maintenance has been minimal.',
    rating: 5,
    initials: 'AA',
    color: 'bg-blue-600',
  },
  {
    name: 'Sarah Mitchell',
    role: 'Property Manager, Abu Dhabi',
    text: 'Quick Clean supplied vending washers and dryers for our apartment complex. Setup was smooth, the machines handle heavy daily use without issues, and tenants are very satisfied with the coin-operated system.',
    rating: 5,
    initials: 'SM',
    color: 'bg-indigo-600',
  },
  {
    name: 'Khalid Hamdan',
    role: 'Gym Facility Manager, Sharjah',
    text: 'The 6kg front load machines are perfect for our gym\'s locker room laundry. Compact, efficient, and the coin mechanism works flawlessly. Quick Clean delivered everything on time and provided great after-sales support.',
    rating: 5,
    initials: 'KH',
    color: 'bg-blue-800',
  },
  {
    name: 'Fatima Al Zaabi',
    role: 'Hotel Operations, Ajman',
    text: 'We outfitted our guest laundry area with Quick Clean machines and couldn\'t be happier. The multiple wash cycle times — quick, standard, heavy — give guests real flexibility. Highly recommend for hospitality setups.',
    rating: 5,
    initials: 'FA',
    color: 'bg-teal-600',
  },
];

function TestimonialsSection() {
  const { ref, visible } = useReveal(0.1);
  return (
    <section className="py-28 px-6 lg:px-16 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <p className="text-blue-600 text-xs font-bold uppercase tracking-[0.3em] mb-3">What Clients Say</p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#0A1628] tracking-tight">
            Trusted by Businesses<br /><span className="text-blue-500">Across the UAE</span>
          </h2>
          <p className="text-gray-500 mt-5 max-w-xl mx-auto text-base leading-relaxed">
            Laundromat owners, property managers, and facility operators rely on Quick Clean for their vending laundry needs.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.1, duration: 0.65 }}
              whileHover={{ y: -4 }}
              className="bg-[#F0F4FF] rounded-3xl p-8 flex flex-col gap-6 cursor-default group hover:shadow-lg transition-shadow duration-400"
            >
              {/* Stars */}
              <div className="flex gap-1">
                {Array.from({ length: t.rating }).map((_, s) => (
                  <svg key={s} width="16" height="16" viewBox="0 0 24 24" fill="#2563EB" className="shrink-0">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-600 text-sm leading-relaxed flex-1">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 border-t border-gray-200 pt-5">
                <div className={`${t.color} w-11 h-11 rounded-full flex items-center justify-center text-white text-sm font-extrabold shrink-0`}>
                  {t.initials}
                </div>
                <div>
                  <p className="text-[#0A1628] text-sm font-extrabold">{t.name}</p>
                  <p className="text-gray-400 text-xs mt-0.5">{t.role}</p>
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
   CTA SECTION
════════════════════════════════════════════════════ */
function CTASection() {
  return (
    <section className="relative py-28 px-6 lg:px-16 overflow-hidden bg-white">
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
            Set Up Your Laundry<br />
            <span className="text-blue-600">Station Today</span>
          </h2>
          <p className="text-gray-500 text-base max-w-xl mx-auto leading-relaxed mb-12">
            Get in touch with Quick Clean to find the right coin-operated washing machines, dryers, and accessories for your commercial or residential setup.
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
            <Link href="/products">
              <motion.span
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="border-2 border-[#0A1628] text-[#0A1628] hover:bg-[#0A1628] hover:text-white px-10 py-4 rounded-full text-sm font-bold uppercase tracking-widest transition-all duration-300 cursor-pointer inline-block"
              >
                View All Products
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
      <TestimonialsSection />
      <CTASection />
    </main>
  );
}