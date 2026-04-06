'use client';

import { CheckIcon } from '@heroicons/react/20/solid';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import { toast } from 'react-hot-toast';

import { useAuthContext } from '@/lib/auth-context';
import { logger } from '@/lib/logger';
import pb from '@/lib/pocketbase';

const PRICING_PLANS = [
  {
    name: 'Free',
    monthlyPrice: '0',
    yearlyPrice: '0',
    description: 'Для тестов, MVP и небольших команд.',
    features: ['1 пространство', 'Публичный feed идей', 'Голосование и комментарии', 'Базовая настройка'],
    cta: 'Начать бесплатно',
    popular: false,
  },
  {
    name: 'Pro',
    monthlyPrice: '5',
    yearlyPrice: '4',
    description: 'Для продуктовых команд, которым нужен контроль и приватность.',
    features: ['Неограниченные пространства', 'Приватные доски', 'Роли и права', 'Приоритетная поддержка'],
    cta: 'Перейти на Pro',
    popular: true,
  },
];

export default function Pricing({ showFree = true }: { showFree?: boolean }) {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const { user } = useAuthContext();
  const router = useRouter();
  const [loadingPrice, setLoadingPrice] = useState<string | null>(null);
  const plansToShow = showFree ? PRICING_PLANS : PRICING_PLANS.filter((p) => p.name !== 'Free');

  const handleCheckout = async (planName: string) => {
    if (!user) {
      router.push('/auth/login');
      return;
    }
    if (planName === 'Free') {
      router.push('/');
      return;
    }

    setLoadingPrice(planName);
    try {
      const priceId = billingCycle === 'monthly'
        ? process.env.NEXT_PUBLIC_STRIPE_PRO_MONTHLY_PRICE_ID
        : process.env.NEXT_PUBLIC_STRIPE_PRO_YEARLY_PRICE_ID;

      if (!priceId) {
        toast.error('Stripe Price ID не настроен');
        return;
      }

      const res = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: pb.authStore.token,
        },
        body: JSON.stringify({ priceId }),
      });

      if (!res.ok) {
        toast.error('Ошибка при создании сессии');
        return;
      }

      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        toast.error('Неверный ответ сервера');
      }
    } catch (err) {
      logger.error('Checkout error:', err);
      toast.error('Ошибка подключения к серверу оплаты');
    } finally {
      setLoadingPrice(null);
    }
  };

  return (
    <section id="pricing" className="w-full max-w-6xl mx-auto px-6">
      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex rounded-full border border-[#d8e7ff] bg-[#f0f6ff] px-4 py-2 text-sm font-bold text-[#1877F2]">Тарифы</div>
        <h2 className="mt-5 text-4xl md:text-5xl font-black tracking-tight text-[#1c1e21]">Прозрачные цены</h2>
        <p className="mt-4 text-lg leading-8 text-[#606770] font-medium">Светлый frontend уже включён. Дальше можно масштабировать пространство по мере роста команды.</p>
      </div>

      <div className="mt-8 flex justify-center">
        <div className="inline-flex rounded-2xl border border-[#dfe3e8] bg-white p-1 shadow-sm">
          <button onClick={() => setBillingCycle('monthly')} className={`rounded-xl px-4 py-2 text-sm font-bold ${billingCycle === 'monthly' ? 'bg-[#1877F2] text-white' : 'text-[#606770]'}`}>Месяц</button>
          <button onClick={() => setBillingCycle('yearly')} className={`rounded-xl px-4 py-2 text-sm font-bold ${billingCycle === 'yearly' ? 'bg-[#1877F2] text-white' : 'text-[#606770]'}`}>Год</button>
        </div>
      </div>

      <div className={`mt-8 grid grid-cols-1 ${plansToShow.length > 1 ? 'md:grid-cols-2' : ''} gap-6 max-w-5xl mx-auto`}>
        {plansToShow.map((plan) => (
          <div key={plan.name} className={`rounded-[28px] border p-8 shadow-sm ${plan.popular ? 'border-[#bfd9ff] bg-[linear-gradient(180deg,#ffffff_0%,#f5f9ff_100%)]' : 'border-[#e4e6eb] bg-white'}`}>
            {plan.popular && <div className="inline-flex rounded-full bg-[#1877F2] px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-white">Popular</div>}
            <h3 className="mt-4 text-3xl font-black text-[#1c1e21]">{plan.name}</h3>
            <p className="mt-2 text-[15px] leading-7 text-[#606770]">{plan.description}</p>
            <div className="mt-6 flex items-end gap-2">
              <span className="text-5xl font-black text-[#1c1e21]">${billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice}</span>
              <span className="pb-1 text-sm font-semibold text-[#606770]">/мес</span>
            </div>
            <div className="mt-6 space-y-3">
              {plan.features.map((feature) => (
                <div key={feature} className="flex items-center gap-3 text-sm font-medium text-[#606770]">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#e7f3ff] text-[#1877F2]"><CheckIcon className="w-4 h-4" /></span>
                  {feature}
                </div>
              ))}
            </div>
            {user?.plan === plan.name.toLowerCase() ? (
              <div className="mt-8 rounded-2xl border border-[#dfe3e8] bg-[#f5f6f7] px-5 py-4 text-center font-bold text-[#606770]">Текущий план</div>
            ) : (
              <button onClick={() => handleCheckout(plan.name)} disabled={loadingPrice === plan.name} className={`mt-8 w-full rounded-2xl px-5 py-4 text-base font-bold transition ${plan.popular ? 'bg-[#1877F2] text-white hover:bg-[#166fe5]' : 'border border-[#dfe3e8] bg-white text-[#1c1e21] hover:border-[#1877F2] hover:text-[#1877F2]'}`}>
                {loadingPrice === plan.name ? 'Загрузка...' : plan.cta}
              </button>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
