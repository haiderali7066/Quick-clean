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

export default function QuickCleanContact() {
  const { ref: heroRef, visible: heroVis } = useReveal(0.01);
  const [form, setForm] = useState({ name: '', email: '', company: '', service: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const services = [
    'Commercial Series – Laundromat / Apartment / University',
    'Residential Series – Home / Small Complex',
    'Industrial Series – Heavy-Duty Operation',
    'Installation Services',
    'Maintenance & Repair',
    'Product Accessories',
    'General Enquiry',
  ];

  const contactCards = [
    { icon: '📍', label: 'Headquarters', value: 'P.O. Box 91800, Musaffah 43\nAbu Dhabi, UAE' },
    { icon: '📞', label: 'Phone', value: '+971 2 565 6023\n+971 50 820 6545' },
    { icon: '✉️', label: 'Email', value: 'info@yasilenergy.com' },
  ];

  const faqs = [
    { q: 'What is the minimum order quantity?', a: 'We cater to single-machine installations as well as large fleet deployments. Contact us for a custom quote.' },
    { q: 'Do you offer installation services?', a: 'Yes — our team handles full installation, commissioning, and post-installation testing at your site.' },
    { q: 'What warranty do machines come with?', a: 'All machines include a comprehensive warranty. Extended service plans are also available.' },
    { q: 'Which payment methods do the machines support?', a: 'Our commercial machines support cash, card, and digital payment options including mobile wallets.' },
  ];

  return (
    <main className="min-h-screen bg-white text-[#0A0F1E] font-sans selection:bg-[#0057FF] selection:text-white">
      <style>{`
        @keyframes kenBurns {
          from { transform: scale(1.05) translateX(0); }
          to   { transform: scale(1.13) translateX(-20px); }
        }
        .form-field {
          background: #EEF3FB;
          border: 2px solid transparent;
          border-radius: 16px;
          padding: 14px 18px;
          font-size: 14px;
          color: #0A0F1E;
          width: 100%;
          outline: none;
          transition: border-color 0.25s ease, background 0.25s ease;
          font-family: inherit;
        }
        .form-field::placeholder { color: #9CA3AF; }
        .form-field:focus { border-color: #0057FF; background: #fff; box-shadow: 0 0 0 4px rgba(0,87,255,0.08); }
        select.form-field { cursor: pointer; }
      `}</style>

      {/* ── HERO ── */}
      <header className="relative w-full h-[65vh] bg-[#050A14] overflow-hidden">
        <img src="https://images.unsplash.com/photo-1556742393-d75f468bfcb0?q=80&w=2070&auto=format&fit=crop" alt="Contact"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
          style={{ animation: 'kenBurns 22s ease-in-out infinite alternate' }} />
        <div className="absolute inset-0 bg-gradient-to-tr from-[#050A14] via-[#050A14]/85 to-[#0057FF]/20" />
        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#0057FF] via-[#38BDF8] to-transparent" />
        {/* decorative rings */}
        <div className="absolute right-20 top-1/2 -translate-y-1/2 w-56 h-56 rounded-full border border-[#0057FF]/15 hidden lg:block" />
        <div className="absolute right-36 top-1/2 -translate-y-1/2 w-32 h-32 rounded-full border border-[#38BDF8]/10 hidden lg:block" />

        <div ref={heroRef} className="relative z-10 h-full flex flex-col justify-end px-6 lg:px-12 pb-20 max-w-6xl"
          style={{ opacity: heroVis ? 1 : 0, transform: heroVis ? 'translateY(0)' : 'translateY(32px)', transition: 'all 1s ease' }}>
          <p className="text-[#38BDF8] text-xs font-bold uppercase tracking-[0.3em] mb-4">Get In Touch</p>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-[1.08] tracking-tighter mb-6 max-w-3xl">
            Let's Find the Right<br /><span className="text-[#38BDF8]">Solution For You.</span>
          </h1>
          <p className="text-white/60 max-w-lg text-base leading-relaxed">
            Whether you need a single residential unit or an enterprise-scale fleet — our team will design a laundry solution that fits your exact requirements.
          </p>
        </div>
      </header>

      {/* ── INFO CARDS ── */}
      <ContactCardsSection cards={contactCards} />

      {/* ── FORM + SIDEBAR ── */}
      <section className="py-24 px-6 lg:px-12 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <FormSection form={form} setForm={setForm} submitted={submitted} setSubmitted={setSubmitted} services={services} />
          <SidebarSection />
        </div>
      </section>

      {/* ── FAQs ── */}
      <FAQSection faqs={faqs} />

      {/* ── DARK CTA ── */}
      <section className="bg-[#050A14] py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#050A14] via-[#050A14]/90 to-[#0057FF]/10" />
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
          <h2 className="text-4xl font-extrabold text-white mb-4 tracking-tight">We respond within 24 hours.</h2>
          <p className="text-gray-400 max-w-md mb-8 text-base">Our team operates Sunday–Thursday, 9am–6pm GST. All enquiries are answered promptly.</p>
          <a href="mailto:info@yasilenergy.com" className="inline-block bg-[#0057FF] hover:bg-[#0047DD] text-white px-10 py-4 rounded-full text-sm font-bold transition-all shadow-[0_0_20px_rgba(0,87,255,0.35)] hover:shadow-[0_0_32px_rgba(0,87,255,0.55)]">
            Email Us Directly
          </a>
        </div>
      </section>

    </main>
  );
}

/* ── sub-components ── */

function ContactCardsSection({ cards }: { cards: any[] }) {
  const { ref, visible } = useReveal(0.1);
  return (
    <section className="py-24 px-6 lg:px-12 max-w-[1400px] mx-auto">
      <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-5" style={{ gridAutoRows: '175px', opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(24px)', transition: 'all 0.8s ease' }}>
        {cards.map((c, i) => (
          <div key={i} className="bg-[#EEF3FB] rounded-3xl p-8 flex flex-col justify-between hover:bg-[#E0EAFF] hover:-translate-y-1 transition-all duration-300 cursor-default shadow-sm"
            style={{ transitionDelay: `${i * 80}ms` }}>
            <span className="text-3xl">{c.icon}</span>
            <div>
              <p className="text-[10px] text-[#0057FF] uppercase tracking-[0.2em] font-bold mb-1">{c.label}</p>
              <p className="text-sm font-bold text-[#0A0F1E] whitespace-pre-line leading-relaxed">{c.value}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function FormSection({ form, setForm, submitted, setSubmitted, services }: any) {
  const { ref, visible } = useReveal(0.1);
  return (
    <div ref={ref} className="lg:col-span-3"
      style={{ opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateX(-24px)', transition: 'all 0.8s ease' }}>
      <div className="bg-[#EEF3FB] rounded-[32px] p-10">
        <h2 className="text-3xl font-extrabold text-[#0A0F1E] tracking-tight mb-2">Request a Quote</h2>
        <p className="text-gray-500 text-sm mb-8">Tell us about your requirements and we'll get back within 24 hours with a tailored proposal.</p>

        {submitted ? (
          <div className="bg-blue-50 border border-[#0057FF]/20 rounded-2xl p-8 text-center">
            <span className="text-4xl block mb-4">✅</span>
            <h3 className="text-xl font-extrabold text-[#0A0F1E] mb-2">Message Sent!</h3>
            <p className="text-gray-500 text-sm">Thank you for reaching out. Our team will be in touch within 24 hours.</p>
          </div>
        ) : (
          <form onSubmit={e => { e.preventDefault(); setSubmitted(true); }} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 block">Full Name *</label>
                <input required className="form-field" placeholder="Ahmed Al Mansoori"
                  value={form.name} onChange={e => setForm((s: any) => ({ ...s, name: e.target.value }))} />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 block">Email Address *</label>
                <input required type="email" className="form-field" placeholder="ahmed@company.com"
                  value={form.email} onChange={e => setForm((s: any) => ({ ...s, email: e.target.value }))} />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 block">Company / Property</label>
                <input className="form-field" placeholder="Your Company or Property Name"
                  value={form.company} onChange={e => setForm((s: any) => ({ ...s, company: e.target.value }))} />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 block">Service Required</label>
                <select className="form-field" value={form.service} onChange={e => setForm((s: any) => ({ ...s, service: e.target.value }))}>
                  <option value="">Select a service...</option>
                  {services.map((s: string) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 block">Message / Requirements *</label>
              <textarea required rows={5} className="form-field resize-none" placeholder="Describe your requirements — number of units, location, installation timeline..."
                value={form.message} onChange={e => setForm((s: any) => ({ ...s, message: e.target.value }))} />
            </div>
            <button type="submit" className="w-full bg-[#0057FF] hover:bg-[#0047DD] text-white py-4 rounded-2xl text-sm font-bold transition-all duration-300 shadow-[0_0_16px_rgba(0,87,255,0.25)] hover:shadow-[0_0_28px_rgba(0,87,255,0.45)] hover:-translate-y-0.5 uppercase tracking-widest">
              Send Request ↗
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

function SidebarSection() {
  const { ref, visible } = useReveal(0.1);
  const series = [
    { name: 'Commercial Series', role: 'High-capacity up to 12 kg', icon: '🏢', color: 'bg-[#EEF3FB]' },
    { name: 'Residential Series', role: 'Compact home-scale units', icon: '🏠', color: 'bg-[#EEF3FB]' },
    { name: 'Industrial Series', role: 'Heavy-duty 24/7 operation', icon: '🏭', color: 'bg-[#EEF3FB]' },
  ];
  return (
    <div ref={ref} className="lg:col-span-2 space-y-5"
      style={{ opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateX(24px)', transition: 'all 0.8s ease' }}>
      {/* Response time card */}
      <div className="bg-[#050A14] rounded-[32px] p-8">
        <p className="text-[#38BDF8] text-[10px] font-bold uppercase tracking-[0.25em] mb-3">Response Time</p>
        <h3 className="text-2xl font-extrabold text-white tracking-tight mb-3">Within 24 Hours</h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-5">Sun–Thu, 9am–6pm GST. All enquiries receive a detailed response.</p>
        <div className="flex flex-col gap-3">
          {['+971 2 565 6023', '+971 50 820 6545'].map(p => (
            <a key={p} href={`tel:${p}`} className="flex items-center gap-3 bg-white/5 hover:bg-white/10 rounded-xl px-4 py-3 transition-colors group">
              <span className="text-[#38BDF8]">📞</span>
              <span className="text-white text-sm font-semibold group-hover:text-[#38BDF8] transition-colors">{p}</span>
            </a>
          ))}
          <a href="mailto:info@yasilenergy.com" className="flex items-center gap-3 bg-[#0057FF]/10 hover:bg-[#0057FF]/20 border border-[#0057FF]/30 rounded-xl px-4 py-3 transition-colors group">
            <span className="text-[#38BDF8]">✉️</span>
            <span className="text-[#38BDF8] text-sm font-semibold group-hover:text-white transition-colors">info@yasilenergy.com</span>
          </a>
        </div>
      </div>

      {/* Series quick links */}
      {series.map((s, i) => (
        <div key={i} className="bg-[#EEF3FB] rounded-[24px] p-5 flex items-center gap-4 hover:bg-[#E0EAFF] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer group">
          <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-2xl shadow-sm group-hover:bg-[#0057FF] transition-colors duration-300">
            <span className={`group-hover:brightness-0 group-hover:invert transition-all`}>{s.icon}</span>
          </div>
          <div className="flex-1">
            <p className="text-[10px] text-[#0057FF] font-bold uppercase tracking-widest">Product Series</p>
            <p className="font-extrabold text-[#0A0F1E] text-sm tracking-tight">{s.name}</p>
            <p className="text-xs text-gray-400">{s.role}</p>
          </div>
          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm group-hover:bg-[#0057FF] group-hover:text-white transition-all duration-300">
            <span className="text-xs font-bold">↗</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function FAQSection({ faqs }: { faqs: any[] }) {
  const { ref, visible } = useReveal(0.1);
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="bg-[#F4F7FF] py-24 px-6 lg:px-12">
      <div className="max-w-[1400px] mx-auto">
        <div ref={ref} className="mb-12"
          style={{ opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(24px)', transition: 'all 0.8s ease' }}>
          <h2 className="text-xs font-bold text-[#0057FF] tracking-widest uppercase mb-3">FAQ</h2>
          <h3 className="text-4xl font-extrabold text-[#0A0F1E] tracking-tight">Frequently Asked Questions</h3>
        </div>
        <div className="max-w-3xl space-y-3">
          {faqs.map((f, i) => (
            <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
              <button className="w-full flex items-center justify-between px-7 py-5 text-left"
                onClick={() => setOpen(open === i ? null : i)}>
                <span className="font-bold text-[#0A0F1E] text-sm pr-4">{f.q}</span>
                <span className={`w-7 h-7 rounded-full bg-[#EEF3FB] flex items-center justify-center shrink-0 transition-transform duration-300 text-[#0057FF] font-bold text-base ${open === i ? 'rotate-45 bg-[#0057FF] text-white' : ''}`}>
                  +
                </span>
              </button>
              <div style={{ maxHeight: open === i ? '200px' : '0', transition: 'max-height 0.35s ease', overflow: 'hidden' }}>
                <p className="px-7 pb-5 text-sm text-gray-500 leading-relaxed">{f.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

