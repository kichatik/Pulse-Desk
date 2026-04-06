'use client';

import React, { useState } from 'react';

const FAQ_DATA = [
  {
    question: 'Зачем нужен PulseDesk?',
    answer:
      'PulseDesk помогает собирать идеи от пользователей, голосовать за них и превращать обратную связь в понятный и прозрачный roadmap продукта.',
  },
  {
    question: 'Как пользователи оставляют идеи?',
    answer:
      'Вы создаёте доску и делитесь ссылкой. Пользователи могут предлагать идеи, голосовать за них и обсуждать прямо внутри платформы.',
  },
  {
    question: 'Можно ли управлять статусами идей?',
    answer:
      'Да. Вы можете менять статус идей: открыто, в работе, запланировано или завершено — чтобы пользователи видели прогресс.',
  },
  {
    question: 'Подходит ли это для команды?',
    answer:
      'Да. PulseDesk идеально подходит для стартапов, продуктовых команд и сервисов, которые хотят развивать продукт вместе с пользователями.',
  },
];

function Item({
  q,
  a,
  open,
  onClick,
}: {
  q: string;
  a: string;
  open: boolean;
  onClick: () => void;
}) {
  return (
    <div
      className={`rounded-[24px] border transition ${
        open
          ? 'border-[#bfd9ff] bg-[#f7fbff]'
          : 'border-[#e4e6eb] bg-white hover:border-[#d0d7de]'
      }`}
    >
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between gap-4 p-6 text-left"
      >
        <span
          className={`text-xl font-black tracking-tight ${
            open ? 'text-[#1877F2]' : 'text-[#1c1e21]'
          }`}
        >
          {q}
        </span>

        <span className="text-2xl font-light text-[#1877F2] transition">
          {open ? '−' : '+'}
        </span>
      </button>

      {open && (
        <div className="px-6 pb-6 text-[15px] leading-7 text-[#606770] font-medium">
          {a}
        </div>
      )}
    </div>
  );
}

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="w-full max-w-4xl mx-auto px-6">
      <div className="text-center">
        <h2 className="text-4xl md:text-5xl font-black tracking-tight text-[#1c1e21]">
          Частые вопросы
        </h2>

        <p className="mt-4 text-lg text-[#606770] font-medium">
          Всё, что нужно знать о работе платформы
        </p>
      </div>

      <div className="mt-8 space-y-4">
        {FAQ_DATA.map((item, index) => (
          <Item
            key={item.question}
            q={item.question}
            a={item.answer}
            open={open === index}
            onClick={() =>
              setOpen(open === index ? null : index)
            }
          />
        ))}
      </div>
    </section>
  );
}