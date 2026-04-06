import Link from 'next/link';
import React from 'react';

export default function CTA() {
  return (
    <section className="w-full max-w-6xl mx-auto px-6">
      <div className="rounded-[32px] border border-[#d8e7ff] bg-[linear-gradient(135deg,#1877F2_0%,#2d88ff_100%)] p-10 md:p-14 text-center shadow-[0_24px_60px_rgba(24,119,242,0.24)]">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white">
            Начните собирать идеи уже сегодня
          </h2>

          <p className="mt-4 text-lg md:text-xl leading-8 text-white/85 font-medium">
            Превратите обратную связь пользователей в реальные улучшения продукта. 
            Собирайте предложения, голосуйте за идеи и стройте roadmap вместе с вашей аудиторией.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/auth/register"
              className="inline-flex items-center justify-center rounded-2xl bg-white px-7 py-4 text-lg font-bold text-[#1877F2] transition hover:-translate-y-0.5"
            >
              Создать доску
            </Link>

            <Link
              href="#demo-preview"
              className="inline-flex items-center justify-center rounded-2xl border border-white/35 px-7 py-4 text-lg font-bold text-white transition hover:bg-white/10"
            >
              Посмотреть демо
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}