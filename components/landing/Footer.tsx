'use client';

import Link from 'next/link';
import React from 'react';

export default function Footer() {
  return (
    <footer className="w-full border-t border-[#e4e6eb] bg-white/80 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10">
          <div className="max-w-md">
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 rounded-2xl bg-[#1877F2] text-white flex items-center justify-center font-black">P</div>
              <div>
                <div className="font-black text-[#1c1e21]">PulseDesk</div>
                <div className="text-sm text-[#606770]">Современная feedback-платформа</div>
              </div>
            </div>
            <p className="mt-4 text-sm leading-7 text-[#606770]">
              Новый светлый frontend с логикой social feed: идеи, обсуждения, статусы и roadmap в более привычной визуальной системе.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-sm">
            <div>
              <div className="font-bold text-[#1c1e21] mb-3">Продукт</div>
              <div className="space-y-2 text-[#606770]">
                <Link href="#demo-preview" className="block hover:text-[#1877F2]">Демо</Link>
                <Link href="#pricing" className="block hover:text-[#1877F2]">Тарифы</Link>
              </div>
            </div>
            <div>
              <div className="font-bold text-[#1c1e21] mb-3">Ресурсы</div>
              <div className="space-y-2 text-[#606770]">
                <Link href="#faq" className="block hover:text-[#1877F2]">FAQ</Link>
                <Link href="/support" className="block hover:text-[#1877F2]">Поддержка</Link>
              </div>
            </div>
            <div>
              <div className="font-bold text-[#1c1e21] mb-3">Документы</div>
              <div className="space-y-2 text-[#606770]">
                <Link href="/privacy" className="block hover:text-[#1877F2]">Privacy</Link>
                <Link href="/terms" className="block hover:text-[#1877F2]">Terms</Link>
              </div>
            </div>
            <div>
              <div className="font-bold text-[#1c1e21] mb-3">Stack</div>
              <div className="space-y-2 text-[#606770]">
                <div>Next.js</div>
                <div>Tailwind CSS</div>
                <div>PocketBase</div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-[#eef0f3] text-sm text-[#606770] flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>© {new Date().getFullYear()} PulseDesk</div>
          <div>Redesigned frontend · blue light UI</div>
        </div>
      </div>
    </footer>
  );
}
