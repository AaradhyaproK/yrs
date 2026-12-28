'use client';

import { useState, useEffect } from 'react';
import { getBirthdayCountdownDetails, type BirthdayCountdownDetails } from '../../lib/dateTools';
import { type SupportedLocale } from '../../i18n/utils';
import InterestingFactsCard from '../InterestingFactsCard';

interface Props {
  initialDay?: number;
  initialMonth?: number;
  lang?: SupportedLocale;
}

const LABELS = {
  en: {
    enterBday: 'Enter Your Birthday (Month & Day)',
    day: 'Day',
    month: 'Month',
    nextCountdown: 'Next Birthday Countdown',
    happyBirthday: 'Happy Birthday! Today is your milestone day.',
    days: 'Days',
    hours: 'Hours',
    mins: 'Mins',
    secs: 'Secs',
    upcoming: 'Upcoming 5 Birthdays (Day of Week)',
  },
  es: {
    enterBday: 'Ingresa tu Cumpleaños (Mes y Día)',
    day: 'Día',
    month: 'Mes',
    nextCountdown: 'Cuenta Regresiva para tu Próximo Cumpleaños',
    happyBirthday: '¡Feliz Cumpleaños! Hoy es tu día especial.',
    days: 'Días',
    hours: 'Horas',
    mins: 'Min',
    secs: 'Seg',
    upcoming: 'Próximos 5 Cumpleaños (Día de la Semana)',
  },
  pt: {
    enterBday: 'Informe seu Aniversário (Mês e Dia)',
    day: 'Dia',
    month: 'Mês',
    nextCountdown: 'Contagem Regressiva para o Próximo Aniversário',
    happyBirthday: 'Feliz Aniversário! Hoje é o seu grande dia.',
    days: 'Dias',
    hours: 'Horas',
    mins: 'Min',
    secs: 'Seg',
    upcoming: 'Próximos 5 Aniversários (Dia da Semana)',
  },
};

export default function BirthdayCountdownCalculator({ initialDay = 15, initialMonth = 6, lang = 'en' }: Props) {
  const [day, setDay] = useState(String(initialDay));
  const [month, setMonth] = useState(String(initialMonth));
  const [details, setDetails] = useState<BirthdayCountdownDetails | null>(null);
  const t = LABELS[lang as keyof typeof LABELS] || LABELS.en;

  const calculate = () => {
    const d = parseInt(day, 10);
    const m = parseInt(month, 10);
    if (!isNaN(d) && !isNaN(m) && d >= 1 && d <= 31 && m >= 1 && m <= 12) {
      setDetails(getBirthdayCountdownDetails({ month: m, day: d }));
    } else {
      setDetails(null);
    }
  };

  useEffect(() => {
    calculate();
  }, [day, month]);

  // Live countdown update every second
  useEffect(() => {
    const timer = setInterval(() => {
      if (document.visibilityState === 'visible') {
        const d = parseInt(day, 10);
        const m = parseInt(month, 10);
        if (!isNaN(d) && !isNaN(m)) {
          setDetails(getBirthdayCountdownDetails({ month: m, day: d }));
        }
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [day, month]);

  return (
    <div className="space-y-6">
      <div className="bg-[#0f1011] border border-[#23252a] p-6 rounded-[12px] space-y-4">
        <label className="block text-xs uppercase font-medium text-[#8a8f98] tracking-wider">
          {t.enterBday}
        </label>
        <div className="flex items-center gap-3">
          <div className="flex-1">
            <label htmlFor="bday-countdown-day" className="block text-[11px] text-[#62666d] mb-1 font-mono uppercase">{t.day}</label>
            <input
              id="bday-countdown-day"
              aria-label={t.day}
              type="number"
              min="1"
              max="31"
              value={day}
              onChange={(e) => setDay((e.target as HTMLInputElement).value)}
              placeholder={t.day}
              className="w-full px-3 py-2 text-center rounded-[8px] border border-[#23252a] bg-[#010102] text-[#f7f8f8] text-sm font-mono focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5e6ad2]"
            />
          </div>
          <div className="flex-1">
            <label htmlFor="bday-countdown-month" className="block text-[11px] text-[#62666d] mb-1 font-mono uppercase">{t.month}</label>
            <input
              id="bday-countdown-month"
              aria-label={t.month}
              type="number"
              min="1"
              max="12"
              value={month}
              onChange={(e) => setMonth((e.target as HTMLInputElement).value)}
              placeholder={t.month}
              className="w-full px-3 py-2 text-center rounded-[8px] border border-[#23252a] bg-[#010102] text-[#f7f8f8] text-sm font-mono focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5e6ad2]"
            />
          </div>
        </div>
      </div>

      {details && (
        <div className="space-y-4">
          <div className="bg-[#0f1011] border border-[#23252a] rounded-[12px] p-6 sm:p-8 text-[#f7f8f8] shadow-sm space-y-4 text-center">
            <div className="text-xs uppercase tracking-wider text-[#5e6ad2] font-semibold font-mono">
              {t.nextCountdown}
            </div>
            {details.isToday ? (
              <div className="text-2xl sm:text-3xl font-semibold text-[#f7f8f8] py-4">
                {t.happyBirthday}
              </div>
            ) : (
              <div className="grid grid-cols-4 gap-2 sm:gap-3 py-2">
                <div className="p-4 bg-[#141516] border border-[#23252a] rounded-[8px]">
                  <div className="text-2xl sm:text-4xl font-mono font-semibold text-[#f7f8f8]">{details.daysRemaining}</div>
                  <div className="text-[10px] uppercase font-mono text-[#8a8f98] mt-1">{t.days}</div>
                </div>
                <div className="p-4 bg-[#141516] border border-[#23252a] rounded-[8px]">
                  <div className="text-2xl sm:text-4xl font-mono font-semibold text-[#f7f8f8]">{details.hoursRemaining}</div>
                  <div className="text-[10px] uppercase font-mono text-[#8a8f98] mt-1">{t.hours}</div>
                </div>
                <div className="p-4 bg-[#141516] border border-[#23252a] rounded-[8px]">
                  <div className="text-2xl sm:text-4xl font-mono font-semibold text-[#f7f8f8]">{details.minutesRemaining}</div>
                  <div className="text-[10px] uppercase font-mono text-[#8a8f98] mt-1">{t.mins}</div>
                </div>
                <div className="p-4 bg-[#141516] border border-[#23252a] rounded-[8px]">
                  <div className="text-2xl sm:text-4xl font-mono font-semibold text-[#f7f8f8]">{details.secondsRemaining}</div>
                  <div className="text-[10px] uppercase font-mono text-[#8a8f98] mt-1">{t.secs}</div>
                </div>
              </div>
            )}
          </div>

          <div className="bg-[#0f1011] border border-[#23252a] p-5 rounded-[12px] space-y-3">
            <h3 className="text-xs font-semibold text-[#8a8f98] uppercase font-mono tracking-wider">
              {t.upcoming}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center text-xs">
              {details.upcomingDaysOfWeek.map((item) => (
                <div className="p-2.5 bg-[#141516] border border-[#23252a] rounded-[8px]">
                  <div className="font-mono font-semibold text-[#f7f8f8]">{item.year}</div>
                  <div className="text-[#8a8f98] mt-0.5">{item.dayName}</div>
                </div>
              ))}
            </div>
          </div>

          <InterestingFactsCard days={details.daysRemaining} lang={lang} />
        </div>
      )}
    </div>
  );
}
