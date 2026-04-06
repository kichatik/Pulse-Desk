'use client';

import React from 'react';

const posts = [
  {
    title: 'Единый кабинет для предложений клиентов',
    text: 'Собирайте идеи, комментарии и реакции в одной ленте, чтобы ничего не терялось в чатах, письмах и таблицах.',
    tag: 'Feedback',
    votes: 128,
    comments: 18,
  },
  {
    title: 'Публичный roadmap для прозрачной работы',
    text: 'Показывайте, какие идеи уже в работе, что запланировано и какие задачи команда рассматривает прямо сейчас.',
    tag: 'Roadmap',
    votes: 76,
    comments: 9,
  },
  {
    title: 'Быстрые обсуждения внутри команды',
    text: 'Комментируйте предложения, уточняйте детали и принимайте решения быстрее прямо внутри рабочего пространства.',
    tag: 'Discussion',
    votes: 203,
    comments: 31,
  },
];

export default function LivePreview() {
  return (
    <section id="demo-preview" className="w-full max-w-6xl mx-auto px-6">
      <div className="text-center max-w-3xl mx-auto mb-10">
        <h2 className="text-4xl md:text-5xl font-black tracking-tight text-[#1c1e21]">
          Как выглядит ваша доска
        </h2>
        <p className="mt-4 text-lg leading-8 text-[#606770] font-medium">
          Единое пространство, где команда и пользователи могут предлагать идеи,
          голосовать за лучшие решения и следить за развитием продукта.
        </p>
      </div>

      <div className="overflow-hidden rounded-[34px] border border-[#dfe3e8] bg-white shadow-[0_30px_80px_rgba(15,20,25,0.08)]">
        <div className="h-14 border-b border-[#eef0f3] bg-[#f5f6f7] flex items-center px-5 gap-3">
          <div className="flex gap-2">
            <span className="h-3 w-3 rounded-full bg-[#d8dde6]" />
            <span className="h-3 w-3 rounded-full bg-[#d8dde6]" />
            <span className="h-3 w-3 rounded-full bg-[#d8dde6]" />
          </div>
          <div className="mx-auto rounded-full border border-[#d9dee5] bg-white px-4 py-1 text-xs font-semibold text-[#606770]">
            pulsedesk.app/workspace/product
          </div>
        </div>

        <div className="grid min-h-[760px] bg-[#f0f2f5] lg:grid-cols-[240px_minmax(0,1fr)_300px]">
          <aside className="border-r border-[#e4e6eb] bg-[#f7f8fa] p-5">
            <div className="flex items-center gap-3 rounded-2xl border border-[#e4e6eb] bg-white p-4 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1877F2] font-black text-white">
                P
              </div>
              <div>
                <div className="font-black text-[#1c1e21]">PulseDesk</div>
                <div className="text-xs text-[#606770]">Product Workspace</div>
              </div>
            </div>

            <div className="mt-5 space-y-2 text-sm font-semibold">
              {['Главная', 'Идеи', 'Roadmap', 'Клиенты', 'Команда'].map((item, idx) => (
                <div
                  key={item}
                  className={`rounded-xl px-4 py-3 ${
                    idx === 0
                      ? 'bg-[#e7f3ff] text-[#1877F2]'
                      : 'text-[#1c1e21] hover:bg-white'
                  }`}
                >
                  {item}
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-[#dce3f1] bg-white p-4">
              <div className="text-xs font-black uppercase tracking-[0.18em] text-[#1877F2]">
                Быстрый поиск
              </div>
              <div className="mt-3 rounded-xl bg-[#f0f2f5] px-4 py-3 text-sm text-[#8a8d91]">
                Поиск по идеям...
              </div>
            </div>
          </aside>

          <main className="space-y-4 p-4 sm:p-6">
            <div className="rounded-[24px] border border-[#dce3f1] bg-white p-5 shadow-sm">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="text-xs font-black uppercase tracking-[0.2em] text-[#1877F2]">
                    Product workspace
                  </div>
                  <h3 className="mt-2 text-2xl font-black text-[#1c1e21]">
                    Лента идей для вашей команды
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#606770]">
                    Собирайте предложения, обсуждайте улучшения и превращайте
                    обратную связь в понятный roadmap продукта.
                  </p>
                </div>
                <button className="rounded-2xl bg-[#1877F2] px-5 py-3 text-sm font-bold text-white">
                  Создать идею
                </button>
              </div>
            </div>

            {posts.map((post) => (
              <article
                key={post.title}
                className="rounded-[24px] border border-[#e4e6eb] bg-white p-5 shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#d8e7ff] font-black text-[#1877F2]">
                    PD
                  </div>
                  <div>
                    <div className="font-bold text-[#1c1e21]">Product Team</div>
                    <div className="text-xs text-[#65676b]">
                      сегодня · активное обсуждение
                    </div>
                  </div>
                </div>

                <h4 className="mt-4 text-xl font-black tracking-tight text-[#1c1e21]">
                  {post.title}
                </h4>

                <p className="mt-2 text-[15px] leading-7 text-[#606770]">
                  {post.text}
                </p>

                <div className="mt-4 inline-flex rounded-full bg-[#e7f3ff] px-3 py-1 text-xs font-bold text-[#1877F2]">
                  {post.tag}
                </div>

                <div className="mt-5 flex flex-wrap gap-3 text-sm font-semibold text-[#65676b]">
                  <div className="rounded-full bg-[#f0f2f5] px-4 py-2">
                    👍 {post.votes}
                  </div>
                  <div className="rounded-full bg-[#f0f2f5] px-4 py-2">
                    💬 {post.comments}
                  </div>
                  <div className="rounded-full bg-[#f0f2f5] px-4 py-2">
                    ↗ Поделиться
                  </div>
                </div>
              </article>
            ))}
          </main>

          <aside className="space-y-4 border-l border-[#e4e6eb] bg-[#f7f8fa] p-5">
            <div className="rounded-[24px] border border-[#e4e6eb] bg-white p-5 shadow-sm">
              <div className="text-sm font-black text-[#1c1e21]">
                Roadmap snapshot
              </div>
              <div className="mt-4 space-y-3">
                {[
                  ['В работе', '5 инициатив'],
                  ['Проверяем', '3 инициативы'],
                  ['Запланировано', '8 инициатив'],
                ].map(([status, meta]) => (
                  <div key={status} className="rounded-2xl bg-[#f0f2f5] px-4 py-3">
                    <div className="font-bold text-[#1c1e21]">{status}</div>
                    <div className="mt-1 text-xs text-[#65676b]">{meta}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[24px] border border-[#dce3f1] bg-[linear-gradient(180deg,#ffffff_0%,#f7fbff_100%)] p-5 shadow-sm">
              <div className="text-sm font-black text-[#1c1e21]">
                Что можно делать
              </div>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-[#606770]">
                <li>• собирать идеи в одном месте</li>
                <li>• отслеживать самые популярные предложения</li>
                <li>• показывать пользователям статус изменений</li>
                <li>• держать команду и клиентов в одном процессе</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}