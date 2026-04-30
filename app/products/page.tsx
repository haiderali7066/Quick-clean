'use client';

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import Link from 'next/link';

/* ════════════════════════════════════════════════════
   TYPES
════════════════════════════════════════════════════ */
type Category = 'All' | 'Top Load' | 'Front Load' | 'Dryer' | 'Accessories';

interface WashTime {
  label: string;
  value: string;
}

interface Spec {
  label: string;
  value: string;
}

interface Product {
  id: string;
  category: Exclude<Category, 'All'>;
  title: string;
  shortDesc: string;
  fullDesc: string;
  capacity?: string;
  rpm?: string;
  coins?: string;
  control?: string;
  dimensions?: string;
  weight?: string;
  display?: string;
  times?: WashTime[];
  specs?: Spec[];
  badge?: string;
  img: string;
}

/* ════════════════════════════════════════════════════
   PRODUCT DATA
════════════════════════════════════════════════════ */
const ALL_PRODUCTS: Product[] = [
  {
    id: 'tl-12kg',
    category: 'Top Load',
    badge: 'Best Seller',
    title: '12 Kg Top Load Washing Machine',
    shortDesc: 'Heavy-duty 12kg capacity top load vending washing machine, perfect for commercial applications.',
    fullDesc: 'Our 12kg top load vending washing machine is engineered for the demands of high-traffic commercial environments. With a 3-coin control system and LED display, it offers self-service simplicity alongside three wash program options. Ideal for laundromats, apartment blocks, and shared laundry facilities.',
    capacity: '12 Kg',
    coins: '3/Coin Control',
    display: 'LED',
    times: [
      { label: 'Quick Wash', value: '23 min' },
      { label: 'Standard Wash', value: '34 min' },
      { label: 'Heavy Wash', value: '45 min' },
    ],
    specs: [
      { label: 'Load Type', value: 'Top Load' },
      { label: 'Capacity', value: '12 Kg' },
      { label: 'Coin System', value: '3-Coin Control' },
      { label: 'Display', value: 'LED' },
      { label: 'Application', value: 'Commercial / Vending' },
    ],
    img: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'fl-12kg',
    category: 'Front Load',
    badge: 'Popular',
    title: '12 Kg Front Load Washing Machine',
    shortDesc: 'Professional 12kg capacity front load vending washing machine with high spin speed for better results.',
    fullDesc: 'The 12kg front load vending washer delivers powerful performance with a 1200 RPM spin speed, ensuring clothes come out thoroughly cleaned and well-wrung. The 3-coin control system allows for three distinct wash programs, and the front-load design makes it easy for end users to load and unload without bending.',
    capacity: '12 Kg',
    coins: '3/Coin Control',
    rpm: '1200 RPM',
    times: [
      { label: 'Quick Wash', value: '25 min' },
      { label: 'Standard Wash', value: '35 min' },
      { label: 'Heavy Wash', value: '45 min' },
    ],
    specs: [
      { label: 'Load Type', value: 'Front Load' },
      { label: 'Capacity', value: '12 Kg' },
      { label: 'Spin Speed', value: '1200 RPM' },
      { label: 'Coin System', value: '3-Coin Control' },
      { label: 'Application', value: 'Commercial / Vending' },
    ],
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'fl-6kg',
    category: 'Front Load',
    title: '6 Kg Front Load Coin Operated Washing Machine',
    shortDesc: 'Compact 6kg capacity front load coin operated washing machine, ideal for smaller spaces.',
    fullDesc: 'This compact 6kg front load coin-operated washer is the ideal solution for smaller installations where space is limited but performance still matters. Its coin-operated mechanism makes it perfect for self-service laundry setups in hostels, small gyms, or compact shared facilities.',
    capacity: '6 Kg',
    coins: 'Coin Operated',
    specs: [
      { label: 'Load Type', value: 'Front Load' },
      { label: 'Capacity', value: '6 Kg' },
      { label: 'Coin System', value: 'Coin Operated' },
      { label: 'Application', value: 'Commercial / Vending' },
    ],
    img: 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'tl-6kg',
    category: 'Top Load',
    title: '6 Kg Top Load Washing Machine',
    shortDesc: 'Space-efficient 6kg capacity top load vending washing machine for smaller installations.',
    fullDesc: 'The 6kg top load vending washer brings all the convenience of our larger machines into a compact footprint. The 3-coin control system and LED display make it easy for users to select their wash program, while the top-load design provides ergonomic access. Perfect for smaller laundry rooms and low-to-medium usage sites.',
    capacity: '6 Kg',
    coins: '3 Coin Control',
    display: 'LED',
    times: [
      { label: 'Quick Wash', value: '23 min' },
      { label: 'Standard Wash', value: '34 min' },
      { label: 'Heavy Wash', value: '45 min' },
    ],
    specs: [
      { label: 'Load Type', value: 'Top Load' },
      { label: 'Capacity', value: '6 Kg' },
      { label: 'Coin System', value: '3-Coin Control' },
      { label: 'Display', value: 'LED' },
      { label: 'Application', value: 'Commercial / Vending' },
    ],
    img: 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'dryer-7kg',
    category: 'Dryer',
    badge: 'New',
    title: '7 Kg Coin Operated Front Load Dryer',
    shortDesc: 'Energy-efficient 7kg capacity front load coin operated dryer with multiple features.',
    fullDesc: 'Our 7kg front load coin-operated dryer is the natural companion to any of our washing machines. The electronic 3-coin control ensures fast, simple operation for end users, while the front-load drum design improves airflow and drying efficiency. Built to perform reliably in high-turnover commercial environments.',
    capacity: '7 Kg',
    control: 'Electronic Control / 3 Coin',
    dimensions: '595 × 595 × 878 mm',
    weight: '4.5 kg (Coin Unit)',
    specs: [
      { label: 'Type', value: 'Front Load Dryer' },
      { label: 'Capacity', value: '7 Kg' },
      { label: 'Control', value: 'Electronic / 3-Coin' },
      { label: 'Dimensions', value: '595 × 595 × 878 mm' },
      { label: 'Pack Dimensions', value: '680 × 695 × 903 mm' },
    ],
    img: 'https://images.unsplash.com/photo-1567113463300-102a7eb3cb26?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'fl-8kg',
    category: 'Front Load',
    title: '8 Kg Front Load Washing Machine',
    shortDesc: 'Versatile 8kg capacity front load vending washing machine suitable for various applications.',
    fullDesc: 'The 8kg front load vending washer strikes the ideal balance between capacity and footprint. With a 1200 RPM spin cycle and 3-coin control, it handles medium to heavy laundry loads with ease. Well-suited for hotels, apartment complexes, and mid-size laundromats that need reliable, efficient performance.',
    capacity: '8 Kg',
    coins: '3/Coin Control',
    rpm: '1200 RPM',
    times: [
      { label: 'Quick Wash', value: '25 min' },
      { label: 'Standard Wash', value: '35 min' },
      { label: 'Heavy Wash', value: '45 min' },
    ],
    specs: [
      { label: 'Load Type', value: 'Front Load' },
      { label: 'Capacity', value: '8 Kg' },
      { label: 'Spin Speed', value: '1200 RPM' },
      { label: 'Coin System', value: '3-Coin Control' },
      { label: 'Application', value: 'Commercial / Vending' },
    ],
    img: 'https://images.unsplash.com/photo-1545173168-9f1947eebb7f?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'tl-8kg',
    category: 'Top Load',
    title: '8 Kg Top Load Washing Machine',
    shortDesc: 'Reliable 8kg capacity top load vending washing machine with multiple washing programs.',
    fullDesc: 'The 8kg top load vending machine delivers reliable, consistent wash results across three program cycles. Its LED display is intuitive for all users, and the 3-coin mechanism makes setup and revenue collection straightforward. An ideal mid-range option for laundromats and residential facilities.',
    capacity: '8 Kg',
    coins: '3/Coin Control',
    display: 'LED',
    times: [
      { label: 'Quick Wash', value: '23 min' },
      { label: 'Standard Wash', value: '34 min' },
      { label: 'Heavy Wash', value: '45 min' },
    ],
    specs: [
      { label: 'Load Type', value: 'Top Load' },
      { label: 'Capacity', value: '8 Kg' },
      { label: 'Coin System', value: '3-Coin Control' },
      { label: 'Display', value: 'LED' },
      { label: 'Application', value: 'Commercial / Vending' },
    ],
    img: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'acc-coin-acceptor',
    category: 'Accessories',
    title: 'Vending Ways Multi Coin Acceptor with Time Control Board',
    shortDesc: 'Advanced multi-coin acceptor compatible with all kinds of coins and tokens, featuring CPU program control.',
    fullDesc: 'This advanced multi-coin acceptor is compatible with a wide range of coins and custom tokens, making it highly flexible for different pricing configurations. The integrated CPU program control board manages time-based vending, allowing operators to set session durations and pricing with ease. Compatible with all Quick Clean vending machines.',
    coins: 'Coins / Tokens',
    dimensions: '28 × 15.5 × 21 mm',
    weight: '4.5 kg',
    specs: [
      { label: 'Compatibility', value: 'All Coins & Tokens' },
      { label: 'Control', value: 'CPU Program Control' },
      { label: 'Dimensions', value: '28 × 15.5 × 21 mm' },
      { label: 'Weight', value: '4.5 kg' },
      { label: 'Feature', value: 'Time Control Board' },
    ],
    img: 'https://images.unsplash.com/photo-1518458028785-8fbcd101ebb9?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'acc-stand',
    category: 'Accessories',
    title: 'Vending Ways Washing Machine Stand',
    shortDesc: 'Sturdy metal stand with rubber base designed specifically for washing machines.',
    fullDesc: 'Purpose-built for our vending washing machines, this powder-coated metal stand elevates machines to a convenient loading height while the rubber base prevents vibration and floor damage. The durable finish ensures long-term resistance to moisture and wear in laundry environments.',
    specs: [
      { label: 'Material', value: 'Metal with Rubber Base' },
      { label: 'Finish', value: 'Powdered Coating' },
      { label: 'Purpose', value: 'Washing Machine Stand' },
      { label: 'Base', value: 'Anti-Vibration Rubber' },
    ],
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800&auto=format&fit=crop',
  },
];

/* ════════════════════════════════════════════════════
   CATEGORY STYLES
════════════════════════════════════════════════════ */
const CAT_STYLE: Record<string, { pill: string; dot: string }> = {
  'Top Load':   { pill: 'bg-blue-100 text-blue-700 border-blue-200',   dot: 'bg-blue-500' },
  'Front Load': { pill: 'bg-indigo-100 text-indigo-700 border-indigo-200', dot: 'bg-indigo-500' },
  'Dryer':      { pill: 'bg-orange-100 text-orange-700 border-orange-200', dot: 'bg-orange-500' },
  'Accessories':{ pill: 'bg-emerald-100 text-emerald-700 border-emerald-200', dot: 'bg-emerald-500' },
};

const CAT_BADGE: Record<string, string> = {
  'Top Load':    'bg-blue-600',
  'Front Load':  'bg-indigo-600',
  'Dryer':       'bg-orange-500',
  'Accessories': 'bg-emerald-600',
};

/* ════════════════════════════════════════════════════
   CATEGORY COUNTS
════════════════════════════════════════════════════ */
const FILTERS: { label: Category; count: number }[] = [
  { label: 'All',         count: ALL_PRODUCTS.length },
  { label: 'Top Load',    count: ALL_PRODUCTS.filter(p => p.category === 'Top Load').length },
  { label: 'Front Load',  count: ALL_PRODUCTS.filter(p => p.category === 'Front Load').length },
  { label: 'Dryer',       count: ALL_PRODUCTS.filter(p => p.category === 'Dryer').length },
  { label: 'Accessories', count: ALL_PRODUCTS.filter(p => p.category === 'Accessories').length },
];

/* ════════════════════════════════════════════════════
   PRODUCT MODAL
════════════════════════════════════════════════════ */
function ProductModal({ product, onClose }: { product: Product; onClose: () => void }) {
  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* Backdrop */}
        <motion.div
          className="absolute inset-0 bg-[#040D1E]/80 backdrop-blur-sm"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        />

        {/* Panel */}
        <motion.div
          className="relative z-10 w-full sm:max-w-3xl bg-white rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-2xl max-h-[92vh] flex flex-col"
          initial={{ y: 60, opacity: 0, scale: 0.97 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 60, opacity: 0, scale: 0.97 }}
          transition={{ type: 'spring', damping: 28, stiffness: 300 }}
        >
          {/* Image */}
          <div className="relative h-56 sm:h-72 shrink-0 overflow-hidden bg-gray-100">
            <img src={product.img} alt={product.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/80 via-[#0A1628]/20 to-transparent" />
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition flex items-center justify-center"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6L6 18M6 6l12 12"/></svg>
            </button>
            <span className={`absolute top-4 left-4 ${CAT_BADGE[product.category]} text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full`}>
              {product.category}
            </span>
            {product.badge && (
              <span className="absolute bottom-4 left-4 bg-white text-[#0A1628] text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                {product.badge}
              </span>
            )}
          </div>

          {/* Scrollable content */}
          <div className="overflow-y-auto flex-1 p-7 sm:p-8">
            <h2 className="text-2xl font-extrabold text-[#0A1628] tracking-tight mb-3">{product.title}</h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-7">{product.fullDesc}</p>

            {/* Quick chips */}
            <div className="flex flex-wrap gap-2 mb-7">
              {product.capacity && <Chip icon="⚖️" label={product.capacity} />}
              {product.coins   && <Chip icon="🪙" label={product.coins} />}
              {product.rpm     && <Chip icon="⚡" label={product.rpm} />}
              {product.display && <Chip icon="💡" label={`${product.display} Display`} />}
              {product.control && <Chip icon="🎛️" label={product.control} />}
            </div>

            {/* Wash times */}
            {product.times && (
              <div className="mb-7">
                <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest mb-3">Wash Programs</p>
                <div className="grid grid-cols-3 gap-3">
                  {product.times.map((t, i) => (
                    <div key={i} className="bg-[#F0F4FF] rounded-2xl p-4 text-center">
                      <p className="text-lg font-extrabold text-[#0A1628]">{t.value}</p>
                      <p className="text-[10px] text-gray-400 mt-1 leading-tight">{t.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Specs table */}
            {product.specs && (
              <div className="mb-8">
                <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest mb-3">Specifications</p>
                <div className="rounded-2xl overflow-hidden border border-gray-100">
                  {product.specs.map((s, i) => (
                    <div key={i} className={`flex items-center justify-between px-5 py-3.5 ${i % 2 === 0 ? 'bg-white' : 'bg-[#F8FAFF]'}`}>
                      <span className="text-xs text-gray-400 font-bold uppercase tracking-wide">{s.label}</span>
                      <span className="text-xs text-[#0A1628] font-bold">{s.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* CTA */}
            <Link href="/contact">
              <motion.span
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="w-full bg-blue-600 hover:bg-blue-500 text-white py-4 rounded-2xl text-sm font-bold uppercase tracking-widest transition-colors shadow-[0_0_20px_rgba(37,99,235,0.3)] cursor-pointer inline-flex items-center justify-center gap-2"
              >
                Enquire About This Product
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </motion.span>
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function Chip({ icon, label }: { icon: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 bg-[#F0F4FF] border border-blue-100 text-[#0A1628] text-xs font-bold px-3 py-1.5 rounded-full">
      <span>{icon}</span> {label}
    </span>
  );
}

/* ════════════════════════════════════════════════════
   PRODUCT CARD
════════════════════════════════════════════════════ */
function ProductCard({ product, index, onOpen }: { product: Product; index: number; onOpen: (p: Product) => void }) {
  const style = CAT_STYLE[product.category];
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ delay: index * 0.06, duration: 0.5 }}
      whileHover={{ y: -6 }}
      onClick={() => onOpen(product)}
      className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500 group cursor-pointer flex flex-col"
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden bg-gray-100 shrink-0">
        <img
          src={product.img}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/80 via-[#0A1628]/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
        <span className={`absolute top-4 left-4 ${CAT_BADGE[product.category]} text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full`}>
          {product.category}
        </span>
        {product.badge && (
          <span className="absolute top-4 right-4 bg-white/90 text-[#0A1628] text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
            {product.badge}
          </span>
        )}
      </div>

      {/* Body */}
      <div className="p-7 flex flex-col flex-1">
        <h3 className="text-base font-extrabold text-[#0A1628] tracking-tight mb-2 leading-snug">{product.title}</h3>
        <p className="text-sm text-gray-500 leading-relaxed mb-5 flex-1">{product.shortDesc}</p>

        {/* Chips */}
        <div className="flex flex-wrap gap-2 mb-5">
          {product.capacity && (
            <span className="bg-blue-50 text-blue-700 text-xs font-bold px-3 py-1 rounded-full border border-blue-100">
              {product.capacity}
            </span>
          )}
          {product.coins && (
            <span className="bg-slate-50 text-slate-700 text-xs font-bold px-3 py-1 rounded-full border border-slate-200">
              🪙 {product.coins}
            </span>
          )}
          {product.rpm && (
            <span className="bg-indigo-50 text-indigo-700 text-xs font-bold px-3 py-1 rounded-full border border-indigo-100">
              ⚡ {product.rpm}
            </span>
          )}
          {product.display && (
            <span className="bg-yellow-50 text-yellow-700 text-xs font-bold px-3 py-1 rounded-full border border-yellow-100">
              💡 {product.display}
            </span>
          )}
        </div>

        {/* Wash times preview */}
        {product.times && (
          <div className="grid grid-cols-3 gap-2 mb-5">
            {product.times.map((t, j) => (
              <div key={j} className="bg-gray-50 rounded-xl p-2.5 text-center">
                <p className="text-xs font-extrabold text-[#0A1628]">{t.value}</p>
                <p className="text-[9px] text-gray-400 mt-0.5 leading-tight">{t.label}</p>
              </div>
            ))}
          </div>
        )}

        {/* CTA */}
        <div className="flex items-center justify-between border-t border-gray-100 pt-5">
          <span className="flex items-center gap-1.5 text-blue-600 hover:text-blue-800 text-sm font-bold transition-colors group/btn">
            View Details
            <svg className="group-hover/btn:translate-x-1 transition-transform" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </span>
          <span className={`text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border ${style.pill}`}>
            {product.category}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

/* ════════════════════════════════════════════════════
   PAGE HERO
════════════════════════════════════════════════════ */
function PageHero() {
  return (
    <section className="relative bg-[#060F1E] overflow-hidden pt-28 pb-20 px-6 lg:px-16">
      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      {/* Glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-indigo-600/15 rounded-full blur-2xl" />
      {/* Bottom line */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-500 via-blue-400 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-gray-500 mb-8">
          <Link href="/"><span className="hover:text-blue-400 transition-colors cursor-pointer">Home</span></Link>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6"/></svg>
          <span className="text-blue-400">Products</span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-blue-400 text-xs font-bold uppercase tracking-[0.35em] mb-4">Our Full Range</p>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tighter leading-[1.04] mb-6 max-w-3xl">
            Vending Laundry<br />
            <span className="text-blue-400">Machines</span>
          </h1>
          <p className="text-gray-400 text-base md:text-lg max-w-xl leading-relaxed">
            Coin-operated washers, dryers, and accessories built for commercial self-service laundry — from compact 6kg units to heavy-duty 12kg machines.
          </p>
        </motion.div>

        {/* Category pills */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.6 }}
          className="flex flex-wrap gap-3 mt-10"
        >
          {(['Top Load', 'Front Load', 'Dryer', 'Accessories'] as const).map(cat => (
            <span key={cat} className="flex items-center gap-2 bg-white/6 border border-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-xs font-bold text-gray-300 uppercase tracking-widest">
              <span className={`w-2 h-2 rounded-full ${CAT_STYLE[cat].dot}`} />
              {cat}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════
   MAIN PRODUCTS PAGE
════════════════════════════════════════════════════ */
export default function ProductsPage() {
  const [activeFilter, setActiveFilter] = useState<Category>('All');
  const [selected, setSelected] = useState<Product | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const filtered = activeFilter === 'All'
    ? ALL_PRODUCTS
    : ALL_PRODUCTS.filter(p => p.category === activeFilter);

  const handleFilterChange = (f: Category) => {
    setActiveFilter(f);
  };

  return (
    <main className="min-h-screen bg-white text-gray-900 selection:bg-blue-600 selection:text-white">
      <PageHero />

      {/* Filter + Grid */}
      <section className="py-16 px-6 lg:px-16 bg-[#F0F4FF]">
        <div className="max-w-7xl mx-auto">

          {/* Filter bar */}
          <div className="flex flex-wrap items-center gap-3 mb-12">
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mr-2 hidden sm:block">Filter:</span>
            {FILTERS.map(f => (
              <button
                key={f.label}
                onClick={() => handleFilterChange(f.label)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
                  activeFilter === f.label
                    ? 'bg-blue-600 text-white shadow-[0_0_16px_rgba(37,99,235,0.35)]'
                    : 'bg-white text-gray-500 hover:bg-blue-50 border border-gray-200'
                }`}
              >
                {f.label}
                <span className={`rounded-full text-[9px] font-extrabold px-1.5 py-0.5 ${
                  activeFilter === f.label ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-400'
                }`}>
                  {f.count}
                </span>
              </button>
            ))}
            <div className="ml-auto hidden sm:block">
              <span className="text-xs text-gray-400">
                Showing <span className="text-[#0A1628] font-bold">{filtered.length}</span> of {ALL_PRODUCTS.length} products
              </span>
            </div>
          </div>

          {/* Grid */}
          <motion.div
            ref={gridRef}
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((p, i) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  index={i}
                  onOpen={setSelected}
                />
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Empty state */}
          {filtered.length === 0 && (
            <div className="text-center py-24 text-gray-400">
              <p className="text-4xl mb-4">🔍</p>
              <p className="font-bold text-lg">No products found</p>
            </div>
          )}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="relative bg-[#0A1628] py-24 px-6 lg:px-16 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-blue-400 text-xs font-bold uppercase tracking-[0.3em] mb-4">Need Help Choosing?</p>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-5">
              Not Sure Which<br />
              <span className="text-blue-400">Machine is Right?</span>
            </h2>
            <p className="text-gray-400 text-base max-w-xl mx-auto leading-relaxed mb-10">
              Our team can help you select the right coin-operated machines based on your space, expected usage volume, and budget.
            </p>
            <Link href="/contact">
              <motion.span
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="bg-blue-600 hover:bg-blue-500 text-white px-10 py-4 rounded-full text-sm font-bold uppercase tracking-widest transition-colors shadow-[0_0_28px_rgba(37,99,235,0.3)] cursor-pointer inline-flex items-center gap-3"
              >
                Talk to Our Team
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </motion.span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Modal */}
      {selected && (
        <ProductModal product={selected} onClose={() => setSelected(null)} />
      )}
    </main>
  );
}