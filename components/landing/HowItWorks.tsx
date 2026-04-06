'use client';

import React from 'react';

const steps = [
  [
    '01',
    'Создайте доску идей',
    'Запустите пространство для сбора обратной связи, настройте категории и откройте доступ для команды или клиентов.',
  ],
  [
    '02',
    'Собирайте предложения',
    'Пользователи могут делиться идеями, голосовать за лучшие решения и обсуждать предложения в одном месте.',
  ],
  [
    '03',
    'Развивайте продукт',
    'Отслеживайте самые востребованные идеи, обновляйте статусы и показывайте пользователям, что их мнение влияет на roadmap.',
  ],
];

export default function HowItWorks() {
  return (
    <section className="w-full max-w-6xl mx-auto px-6 py-6">
      <div className="text-center max-w-3xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-black tracking-tight text-[#1c1e21]">
          Как это работает
        </h2>
        <p className="mt-4 text-lg leading-8 text-[#606770] font-medium">
          Создайте доску, соберите идеи от пользователей и превращайте обратную
          связь в понятные шаги развития продукта.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        {steps.map(([num, title, text]) => (
          <div
            key={num}
            className="rounded-[28px] border border-[#dce3f1] bg-[linear-gradient(180deg,#ffffff_0%,#f7faff_100%)] p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(24,119,242,0.10)]"
          >
            <div className="text-sm font-black tracking-[0.24em] text-[#1877F2]">
              {num}
            </div>
            <div className="mt-5 text-2xl font-black text-[#1c1e21]">
              {title}
            </div>
            <p className="mt-3 text-[15px] leading-7 text-[#606770] font-medium">
              {text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}