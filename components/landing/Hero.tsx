'use client';

import Link from 'next/link';
import React from 'react';

export default function Hero() {
  return (
    <section className="w-full max-w-6xl mx-auto px-6 pt-4">
      <div className="grid overflow-hidden rounded-[32px] border border-[#dce3f1] bg-white shadow-[0_24px_60px_rgba(24,119,242,0.08)] lg:grid-cols-[1.05fr_0.95fr] gap-10 items-center">
        <div className="p-8 text-left sm:p-12 lg:p-14">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#d8e7ff] bg-[#f0f6ff] px-4 py-2 text-sm font-semibold text-[#1877F2]">
            PulseDesk · Product feedback platform
          </div>

          <h1 className="mt-6 text-5xl font-black leading-[1.02] tracking-tight text-[#1c1e21] md:text-6xl lg:text-7xl">
            Управляйте идеями
            <span className="block text-[#1877F2]">
              которые двигают продукт вперёд
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg font-medium leading-8 text-[#606770] md:text-xl">
            Собирайте обратную связь, обсуждайте предложения, отслеживайте
            приоритеты и показывайте пользователям, как развивается ваш продукт
            — в одном пространстве.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/auth/register"
              className="inline-flex items-center justify-center rounded-2xl bg-[#1877F2] px-7 py-4 text-lg font-bold text-white shadow-[0_14px_30px_rgba(24,119,242,0.25)] transition hover:-translate-y-0.5 hover:bg-[#166fe5]"
            >
              Создать доску
            </Link>
            <Link
              href="#demo-preview"
              className="inline-flex items-center justify-center rounded-2xl border border-[#d8dee9] bg-white px-7 py-4 text-lg font-bold text-[#1c1e21] transition hover:border-[#1877F2] hover:text-[#1877F2]"
            >
              Посмотреть демо
            </Link>
          </div>

          <div className="mt-10 grid max-w-xl grid-cols-3 gap-4">
            {[
              ['Лента идей', 'Все предложения в одном месте'],
              ['Прозрачный roadmap', 'Показывайте статус изменений'],
              ['Команда и клиенты', 'Работают в одном процессе'],
            ].map(([title, desc]) => (
              <div
                key={title}
                className="rounded-2xl border border-[#e4e6eb] bg-[#f7f8fa] px-4 py-4"
              >
                <div className="text-sm font-bold text-[#1c1e21]">{title}</div>
                <div className="mt-1 text-xs font-medium text-[#606770]">
                  {desc}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="h-full min-h-[420px] border-l border-[#eef1f5] bg-[linear-gradient(180deg,#f0f6ff_0%,#ffffff_100%)] p-6 sm:p-8 lg:p-10">
          <div className="mx-auto flex h-full max-w-md flex-col gap-4 rounded-[28px] border border-[#dfe3e8] bg-[#f0f2f5] p-4 shadow-inner">
            <div className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1877F2] font-black text-white">
                P
              </div>
              <div>
                <div className="text-sm font-bold text-[#1c1e21]">
                  Product Pulse
                </div>
                <div className="text-xs text-[#65676b]">
                  Главная команда продукта
                </div>
              </div>
            </div>

            {[
              [
                'Новый onboarding для клиентов',
                'Собираем предложения по первому опыту использования и улучшаем путь новых пользователей.',
                '78 голосов · 14 комментариев',
              ],
              [
                'Упрощённый кабинет администратора',
                'Сокращаем количество действий в панели управления и делаем интерфейс понятнее.',
                '42 голоса · 6 комментариев',
              ],
              [
                'AI-сводка по новым предложениям',
                'Краткая выжимка помогает быстрее понять суть идеи и её возможный приоритет.',
                '119 голосов · 22 комментария',
              ],
            ].map(([title, description, meta], idx) => (
              <div
                key={title}
                className="rounded-3xl border border-[#e4e6eb] bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#1877F2]">
                    Пост #{idx + 1}
                  </div>
                  <div className="rounded-full bg-[#e7f3ff] px-3 py-1 text-xs font-semibold text-[#1877F2]">
                    Обсуждение
                  </div>
                </div>

                <div className="mt-3 text-base font-bold text-[#1c1e21]">
                  {title}
                </div>

                <div className="mt-2 text-sm leading-6 text-[#606770]">
                  {description}
                </div>

                <div className="mt-4 flex items-center gap-3 text-xs font-semibold text-[#65676b]">
                  <span>👍 {12 + idx * 9}</span>
                  <span>💬 {4 + idx * 2}</span>
                  <span>{meta}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}