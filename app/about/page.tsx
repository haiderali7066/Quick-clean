'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

function useReveal(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

function Counter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const { ref, visible } = useReveal(0.4);
  useEffect(() => {
    if (!visible) return;
    let n = 0; const step = Math.max(1, Math.ceil(target / 55));
    const t = setInterval(() => { n += step; if (n >= target) { setCount(target); clearInterval(t); } else setCount(n); }, 18);
    return () => clearInterval(t);
  }, [visible, target]);
  return <span ref={ref}>{count}{suffix}</span>;
}

export default function QuickCleanAbout() {
  const { ref: heroRef, visible: heroVis } = useReveal(0.01);

  const features = [
    { icon: '⚡', title: 'Energy Efficient', desc: 'Optimized energy consumption without sacrificing wash performance.' },
    { icon: '🔧', title: 'Easy Maintenance', desc: 'Simple servicing with easily available parts — minimal downtime.' },
    { icon: '🛡️', title: 'Warranty Protection', desc: 'Comprehensive warranty coverage on all machines.' },
    { icon: '📱', title: 'User-Friendly', desc: 'Intuitive interface for all users — no training required.' },
    { icon: '🌙', title: '24/7 Operation', desc: 'Engineered for continuous, uninterrupted usage.' },
    { icon: '💎', title: 'Premium Build', desc: 'High-quality durable materials for long-term performance.' },
  ];

  const series = [
    {
      name: 'Commercial Series',
      sub: 'Laundromats · Apartments · Universities',
      features: ['High capacity up to 12 kg', 'Multiple payment options', 'Remote monitoring', 'Customizable wash cycles', 'Quick wash functionality'],
      img: 'https://images.unsplash.com/photo-1545173168-9f1947eebb7f?q=80&w=800&auto=format&fit=crop',
      icon: '🏢',
    },
    {
      name: 'Residential Series',
      sub: 'Homes · Small Apartments',
      features: ['Compact footprint', 'Easy installation', 'Quiet operation', 'Energy-star rated', 'Simple controls'],
      img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800&auto=format&fit=crop',
      icon: '🏠',
    },
    {
      name: 'Industrial Series',
      sub: 'Large-Scale Operations',
      features: ['Heavy-duty construction', 'Continuous 24/7 operation', 'High-volume throughput', 'Advanced diagnostics', 'Fleet management ready'],
      img: 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?q=80&w=800&auto=format&fit=crop',
      icon: '🏭',
    },
  ];

  const markets = ['Residential Buildings', 'Universities & Campuses', 'Shopping Malls', 'Hotels & Hospitality', 'Commercial Complexes', 'Laundromats', 'Industrial Facilities'];

  return (
    <main className="min-h-screen bg-white text-[#0A0F1E] font-sans selection:bg-[#0057FF] selection:text-white">
      <style>{`
        @keyframes kenBurns {
          from { transform: scale(1.05) translateX(0); }
          to   { transform: scale(1.13) translateX(-20px); }
        }
        @keyframes floatBubble {
          0%,100% { transform: translateY(0); }
          50%      { transform: translateY(-16px); }
        }
        .bubble  { animation: floatBubble 6s ease-in-out infinite; }
        .bubble2 { animation: floatBubble 8s ease-in-out infinite 1.5s; }
      `}</style>

      {/* ── HERO ── */}
      <header className="relative w-full h-[70vh] bg-[#050A14] overflow-hidden">
        <img src="https://images.unsplash.com/photo-1545173168-9f1947eebb7f?q=80&w=2070&auto=format&fit=crop" alt="About"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
          style={{ animation: 'kenBurns 22s ease-in-out infinite alternate' }} />
        <div className="absolute inset-0 bg-gradient-to-tr from-[#050A14] via-[#050A14]/85 to-[#0057FF]/20" />
        <div className="absolute top-20 right-16 w-24 h-24 rounded-full border border-[#38BDF8]/20 bg-[#38BDF8]/5 bubble hidden lg:block" />
        <div className="absolute top-40 right-48 w-10 h-10 rounded-full bg-[#0057FF]/15 bubble2 hidden lg:block" />
        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#0057FF] via-[#38BDF8] to-transparent" />

        <div ref={heroRef} className="relative z-10 h-full flex flex-col justify-end px-6 lg:px-12 pb-20 max-w-6xl"
          style={{ opacity: heroVis ? 1 : 0, transform: heroVis ? 'translateY(0)' : 'translateY(32px)', transition: 'all 1s ease' }}>
          <p className="text-[#38BDF8] text-xs font-bold uppercase tracking-[0.3em] mb-4">About Us</p>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-[1.08] tracking-tighter mb-6 max-w-3xl">
            Innovation in<br /><span className="text-[#38BDF8]">Every Wash Cycle.</span>
          </h1>
          <p className="text-white/60 max-w-xl text-base leading-relaxed">
            Quick Clean General Trading delivers smart, efficient, and scalable vending washing solutions — improving operational efficiency and user satisfaction across multiple industries.
          </p>
        </div>
      </header>

      {/* ── WHO WE ARE ── */}
      <OverviewSection />

      {/* ── STATS BAND ── */}
      <section className="bg-[#050A14] py-20 px-6 lg:px-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: 'repeating-linear-gradient(0deg,#fff 0,#fff 1px,transparent 1px,transparent 60px),repeating-linear-gradient(90deg,#fff 0,#fff 1px,transparent 1px,transparent 60px)' }} />
        <div className="relative z-10 max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
          {[
            { target: 3,  suffix: '',   label: 'Product Series' },
            { target: 12, suffix: 'kg', label: 'Max Capacity' },
            { target: 24, suffix: '/7', label: 'Operation Uptime' },
            { target: 5,  suffix: '+',  label: 'Market Segments' },
          ].map((s, i) => (
            <div key={i}>
              <div className="text-5xl font-extrabold text-white tracking-tighter mb-2">
                <Counter target={s.target} suffix={s.suffix} />
              </div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#38BDF8] font-bold">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── PRODUCT SERIES ── */}
      <SeriesSection series={series} />

      {/* ── KEY FEATURES ── */}
      <section className="bg-[#F4F7FF] py-32 px-6 lg:px-12">
        <div className="max-w-[1400px] mx-auto">
          <FeaturesHeader />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-5 mt-12">
            {features.map((f, i) => <FeatureCard key={i} f={f} delay={i * 80} />)}
          </div>
        </div>
      </section>

      {/* ── TARGET MARKETS ── */}
      <section className="py-32 px-6 lg:px-12 max-w-[1400px] mx-auto">
        <MarketsGrid markets={markets} />
      </section>

      {/* ── VISION / MISSION ── */}
      <VisionMission />

      {/* ── CTA ── */}
      <section className="bg-[#050A14] py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#050A14] via-[#050A14]/90 to-[#0057FF]/10" />
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
          <h2 className="text-4xl font-extrabold text-white mb-4 tracking-tight">Ready to Install?</h2>
          <p className="text-gray-400 max-w-md mb-8 text-base">Contact our team for a free site assessment and customised solution proposal.</p>
          <div className="flex flex-wrap gap-4">
            <Link href="/contact" className="bg-[#0057FF] hover:bg-[#0047DD] text-white px-10 py-4 rounded-full text-sm font-bold transition-all shadow-[0_0_20px_rgba(0,87,255,0.35)] hover:shadow-[0_0_32px_rgba(0,87,255,0.55)]">
              Contact Us
            </Link>
            <Link href="/" className="bg-transparent border border-white/30 text-white px-10 py-4 rounded-full text-sm font-bold hover:bg-white hover:text-[#0A0F1E] transition-all duration-300">
              View Products
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}

/* ── sub-components ── */

function OverviewSection() {
  const { ref, visible } = useReveal(0.1);
  return (
    <section className="py-32 px-6 lg:px-12 max-w-[1400px] mx-auto">
      <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center"
        style={{ opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(24px)', transition: 'all 0.8s ease' }}>
        <div>
          <h2 className="text-xs font-bold text-[#0057FF] tracking-widest uppercase mb-3">Who We Are</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-[#0A0F1E] tracking-tight mb-6">
            Vending Laundry,<br />Reimagined.
          </h3>
          <p className="text-gray-600 text-base leading-relaxed mb-5">
            Quick Clean General Trading is a UAE-based company specializing in innovative vending washing machine solutions designed for commercial, residential, and industrial applications.
          </p>
          <p className="text-gray-600 text-base leading-relaxed mb-8">
            We focus on delivering efficient, reliable, and user-friendly laundry systems that enhance convenience, optimize operations, and improve customer experience — combining advanced technology with energy efficiency and ease of use.
          </p>
          <div className="flex flex-wrap gap-3">
            {['Advanced Technology', 'Energy Efficient', 'Scalable Solutions', 'UAE Based'].map(tag => (
              <span key={tag} className="bg-[#EEF3FB] text-[#0057FF] text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest border border-[#0057FF]/15">{tag}</span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-3xl overflow-hidden h-52 relative group shadow-md">
            <img src="https://images.unsplash.com/photo-1545173168-9f1947eebb7f?q=80&w=800&auto=format&fit=crop" alt="Commercial" className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1E]/75 to-transparent" />
            <p className="absolute bottom-4 left-4 text-white text-xs font-bold uppercase tracking-widest">Commercial</p>
          </div>
          <div className="rounded-3xl overflow-hidden h-52 relative group shadow-md mt-6">
            <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800&auto=format&fit=crop" alt="Residential" className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1E]/75 to-transparent" />
            <p className="absolute bottom-4 left-4 text-white text-xs font-bold uppercase tracking-widest">Residential</p>
          </div>
          <div className="rounded-3xl overflow-hidden h-52 relative group shadow-md col-span-2">
            <img src="https://images.unsplash.com/photo-1582735689369-4fe89db7114c?q=80&w=800&auto=format&fit=crop" alt="Industrial" className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1E]/75 to-transparent" />
            <p className="absolute bottom-4 left-4 text-white text-xs font-bold uppercase tracking-widest">Industrial</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function SeriesSection({ series }: { series: any[] }) {
  const { ref, visible } = useReveal(0.1);
  return (
    <section className="py-32 px-6 lg:px-12 max-w-[1400px] mx-auto">
      <div ref={ref} className="mb-16"
        style={{ opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(24px)', transition: 'all 0.8s ease' }}>
        <h2 className="text-xs font-bold text-[#0057FF] tracking-widest uppercase mb-3">Product Categories</h2>
        <h3 className="text-4xl md:text-5xl font-extrabold text-[#0A0F1E] tracking-tight">Our Three Series</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {series.map((s, i) => <SeriesCard key={i} s={s} delay={i * 120} />)}
      </div>
    </section>
  );
}

function SeriesCard({ s, delay }: { s: any; delay: number }) {
  const { ref, visible } = useReveal(0.1);
  const [hov, setHov] = useState(false);
  return (
    <div ref={ref}
      style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(32px)', transition: `all 0.7s ease ${delay}ms` }}
      className={`rounded-3xl overflow-hidden shadow-sm cursor-default group transition-all duration-400 ${hov ? 'shadow-xl -translate-y-2' : ''}`}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}>
      <div className="relative h-48 overflow-hidden">
        <img src={s.img} alt={s.name} className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1E]/85 via-[#0057FF]/15 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#0057FF] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
        <div className="absolute bottom-5 left-6">
          <span className="text-[9px] font-bold text-[#38BDF8] uppercase tracking-widest">{s.icon} Series</span>
          <p className="text-base font-extrabold text-white leading-snug mt-0.5">{s.name}</p>
          <p className="text-[10px] text-white/50">{s.sub}</p>
        </div>
      </div>
      <div className="bg-[#EEF3FB] p-7">
        <p className="text-[10px] font-bold text-[#0057FF] uppercase tracking-widest mb-3">Key Features</p>
        <ul className="space-y-2">
          {s.features.map((f: string, j: number) => (
            <li key={j} className="flex items-start gap-2.5 text-sm text-gray-700">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#0057FF] shrink-0" />{f}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function FeaturesHeader() {
  const { ref, visible } = useReveal(0.1);
  return (
    <div ref={ref} style={{ opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(20px)', transition: 'all 0.7s ease' }}>
      <h2 className="text-xs font-bold text-[#0057FF] tracking-widest uppercase mb-3">Key Features</h2>
      <h3 className="text-4xl md:text-5xl font-extrabold text-[#0A0F1E] tracking-tight">Built to Perform.</h3>
    </div>
  );
}

function FeatureCard({ f, delay }: { f: any; delay: number }) {
  const { ref, visible } = useReveal(0.1);
  return (
    <div ref={ref}
      style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(28px)', transition: `all 0.6s ease ${delay}ms` }}
      className="bg-white rounded-3xl p-7 flex flex-col gap-4 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
      <span className="text-3xl">{f.icon}</span>
      <div>
        <h4 className="text-base font-extrabold text-[#0A0F1E] tracking-tight mb-1.5">{f.title}</h4>
        <p className="text-xs text-gray-500 leading-relaxed">{f.desc}</p>
      </div>
    </div>
  );
}

function MarketsGrid({ markets }: { markets: string[] }) {
  const { ref, visible } = useReveal(0.1);
  return (
    <div ref={ref} style={{ opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(24px)', transition: 'all 0.8s ease' }}>
      <h2 className="text-xs font-bold text-[#0057FF] tracking-widest uppercase mb-3">Target Market</h2>
      <h3 className="text-4xl md:text-5xl font-extrabold text-[#0A0F1E] tracking-tight mb-10">Who We Serve</h3>
      <div className="flex flex-wrap gap-4">
        {markets.map((m, i) => (
          <div key={i} className="bg-[#EEF3FB] border border-[#0057FF]/10 rounded-2xl px-6 py-4 flex items-center gap-3 hover:bg-[#E0EAFF] hover:border-[#0057FF]/30 hover:-translate-y-0.5 transition-all duration-300 cursor-default">
            <span className="w-2 h-2 rounded-full bg-[#0057FF]" />
            <span className="text-sm font-bold text-[#0A0F1E] tracking-tight">{m}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function VisionMission() {
  const { ref, visible } = useReveal(0.1);
  return (
    <section className="bg-[#F4F7FF] py-24 px-6 lg:px-12">
      <div className="max-w-[1400px] mx-auto">
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-6"
          style={{ opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(24px)', transition: 'all 0.8s ease' }}>
          <div className="bg-[#050A14] rounded-3xl p-10 relative overflow-hidden hover:-translate-y-1 transition-transform duration-300 shadow-lg">
            <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-[#0057FF]/10 -translate-y-1/2 translate-x-1/2" />
            <p className="text-[#38BDF8] text-xs font-bold uppercase tracking-[0.25em] mb-4">Core Offering</p>
            <h3 className="text-2xl font-extrabold text-white tracking-tight mb-4">Smart Vending Washing Solutions</h3>
            <p className="text-gray-400 text-sm leading-relaxed">State-of-the-art vending washing machines combining advanced technology, energy efficiency, ease of use, and continuous operation capability.</p>
          </div>
          <div className="bg-[#EEF3FB] rounded-3xl p-10 relative overflow-hidden hover:-translate-y-1 transition-transform duration-300 shadow-sm">
            <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-[#0057FF]/8 -translate-y-1/2 translate-x-1/2" />
            <p className="text-[#0057FF] text-xs font-bold uppercase tracking-[0.25em] mb-4">Value Proposition</p>
            <h3 className="text-2xl font-extrabold text-[#0A0F1E] tracking-tight mb-4">Efficient, Scalable & Reliable</h3>
            <p className="text-gray-600 text-sm leading-relaxed">Quick Clean delivers smart, efficient, and scalable vending washing solutions that improve operational efficiency and user satisfaction across multiple industries.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

