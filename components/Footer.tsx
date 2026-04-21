'use client';

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-black text-white border-t border-white/10">
      <div className="max-w-[1300px] mx-auto px-6 py-16">

        {/* TOP GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* BRAND */}
          <div>
            <h2 className="text-2xl font-bold tracking-tight">
              Quick Clean
            </h2>
            <p className="text-blue-400 text-sm font-semibold mt-1">
              General Trading L.L.C – O.P.C
            </p>

            <p className="text-white/60 text-sm mt-4 leading-relaxed">
              Delivering high-quality household and commercial products across the UAE,
              including electronics, appliances, and advanced cleaning equipment.
            </p>

            {/* CTA */}
            <Link
              href="/contact"
              className="inline-block mt-6 bg-blue-500 hover:bg-blue-400 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition"
            >
              Get In Touch
            </Link>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="text-sm font-semibold mb-5 uppercase tracking-wider text-white/80">
              Quick Links
            </h3>
            <div className="flex flex-col gap-3 text-sm">
              <Link href="/" className="text-white/60 hover:text-blue-400 transition">
                Home
              </Link>
              <Link href="/about" className="text-white/60 hover:text-blue-400 transition">
                About Us
              </Link>
              <Link href="/contact" className="text-white/60 hover:text-blue-400 transition">
                Contact
              </Link>
            </div>
          </div>

          {/* SERVICES / PRODUCTS */}
          <div>
            <h3 className="text-sm font-semibold mb-5 uppercase tracking-wider text-white/80">
              Products
            </h3>
            <div className="flex flex-col gap-3 text-sm text-white/60">
              <p className="hover:text-blue-400 transition cursor-default">
                Home Appliances
              </p>
              <p className="hover:text-blue-400 transition cursor-default">
                Electronics
              </p>
              <p className="hover:text-blue-400 transition cursor-default">
                Cleaning Equipment
              </p>
              <p className="hover:text-blue-400 transition cursor-default">
                Cooling Systems
              </p>
            </div>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="text-sm font-semibold mb-5 uppercase tracking-wider text-white/80">
              Contact
            </h3>

            <div className="text-sm text-white/60 space-y-3">
              <p>123 Business Bay, Dubai
United Arab Emirates</p>
              <p>+971 4 123 4567</p>
              <p>info@quickcleantrading.com</p>
            </div>

            {/* SMALL NOTE */}
            <p className="text-white/40 text-xs mt-5 leading-relaxed">
              Part of Yasil Energy Group, delivering reliable trading solutions across the region.
            </p>
          </div>

        </div>

        {/* DIVIDER */}
        <div className="border-t border-white/10 mt-14 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-xs text-white/50">
            © {new Date().getFullYear()} Quick Clean General Trading. All rights reserved. Developed by Devntom Soluions
          </p>

          <div className="flex gap-6 text-xs text-white/50">
            <Link href="/" className="hover:text-blue-400 transition">
              Home
            </Link>
            <Link href="/about" className="hover:text-blue-400 transition">
              About
            </Link>
            <Link href="/contact" className="hover:text-blue-400 transition">
              Contact
            </Link>
          </div>

        </div>
      </div>
    </footer>
  );
}