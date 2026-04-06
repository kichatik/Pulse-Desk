import React from 'react';

const items = [
  {
    title: 'Все идеи в одном месте',
    text: 'Собирайте предложения пользователей, обсуждения и голосования в единой ленте без таблиц и разрозненных чатов.',
    icon: '💡',
  },
  {
    title: 'Прозрачный roadmap',
    text: 'Показывайте, какие идеи в работе, что запланировано и какие задачи команда рассматривает прямо сейчас.',
    icon: '🗺️',
  },
  {
    title: 'Совместная работа',
    text: 'Команда и пользователи участвуют в одном процессе: обсуждают идеи, влияют на решения и видят результат.',
    icon: '👥',
  },
];

export default function Features() {
  return (
    <section className="w-full max-w-6xl mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {items.map((item) => (
          <div
            key={item.title}
            className="rounded-[28px] border border-[#dde3ea] bg-white p-7 shadow-[0_12px_30px_rgba(15,20,25,0.04)] transition hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(24,119,242,0.08)]"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e7f3ff] text-2xl">
              {item.icon}
            </div>

            <h3 className="mt-5 text-2xl font-black tracking-tight text-[#1c1e21]">
              {item.title}
            </h3>

            <p className="mt-3 text-[15px] leading-7 text-[#606770] font-medium">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}