'use client';

import { useState } from 'react';
import { calculatePetAge, type DogSize, type PetAgeResult } from '../../lib/dateTools';
import { type SupportedLocale } from '../../i18n/utils';
import InterestingFactsCard from '../InterestingFactsCard';

const LABELS = {
  en: {
    species: 'Species',
    dog: 'Canine (Dog)',
    cat: 'Feline (Cat)',
    petAge: 'Pet Age (Calendar Years)',
    dogSize: 'Dog Size / Weight Class',
    small: 'Small (< 20 lbs / 9 kg)',
    medium: 'Medium (21–50 lbs / 10–23 kg)',
    large: 'Large (51–90 lbs / 24–40 kg)',
    giant: 'Giant (> 90 lbs / 41+ kg)',
    equivAge: 'Equivalent Human Age',
    humanYears: 'human years',
    vetStage: 'Veterinary Stage:',
    standard: 'Standard:',
  },
  es: {
    species: 'Especie',
    dog: 'Canino (Perro)',
    cat: 'Felino (Gato)',
    petAge: 'Edad de la Mascota (Años Calendario)',
    dogSize: 'Tamaño / Peso del Perro',
    small: 'Pequeño (< 9 kg / 20 lbs)',
    medium: 'Mediano (10–23 kg / 21–50 lbs)',
    large: 'Grande (24–40 kg / 51–90 lbs)',
    giant: 'Gigante (> 41 kg / 90+ lbs)',
    equivAge: 'Edad Humana Equivalente',
    humanYears: 'años humanos',
    vetStage: 'Etapa Veterinaria:',
    standard: 'Estándar:',
  },
  pt: {
    species: 'Espécie',
    dog: 'Canino (Cão)',
    cat: 'Felino (Gato)',
    petAge: 'Idade do Pet (Anos de Calendário)',
    dogSize: 'Porte / Peso do Cão',
    small: 'Pequeno (< 9 kg / 20 lbs)',
    medium: 'Médio (10–23 kg / 21–50 lbs)',
    large: 'Grande (24–40 kg / 51–90 lbs)',
    giant: 'Gigante (> 41 kg / 90+ lbs)',
    equivAge: 'Idade Humana Equivalente',
    humanYears: 'anos humanos',
    vetStage: 'Fase Veterinária:',
    standard: 'Padrão:',
  },
};

export default function PetAgeCalculator({ lang }: { lang: SupportedLocale }) {
  const [species, setSpecies] = useState<'dog' | 'cat'>('dog');
  const [petYears, setPetYears] = useState('3');
  const [dogSize, setDogSize] = useState<DogSize>('medium');
  const t = LABELS[lang as keyof typeof LABELS] || LABELS.en;

  const [result, setResult] = useState<PetAgeResult>(() =>
    calculatePetAge('dog', 3, 'medium')
  );

  return (
    <div className="space-y-6">
      <div className="bg-[#0f1011] p-6 rounded-[12px] border border-[#23252a] space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs uppercase font-medium text-[#8a8f98] tracking-wider mb-2">
              {t.species}
            </label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => { setSpecies('dog'); setResult(calculatePetAge('dog', parseFloat(petYears) || 1, dogSize)); }}
                className={`flex-1 py-2 rounded-[8px] text-xs font-medium transition-colors ${
                  species === 'dog'
                    ? 'bg-[#5e6ad2] text-white shadow-sm'
                    : 'bg-[#141516] border border-[#23252a] text-[#8a8f98] hover:text-[#f7f8f8]'
                }`}
              >
                {t.dog}
              </button>
              <button
                type="button"
                onClick={() => { setSpecies('cat'); setResult(calculatePetAge('cat', parseFloat(petYears) || 1)); }}
                className={`flex-1 py-2 rounded-[8px] text-xs font-medium transition-colors ${
                  species === 'cat'
                    ? 'bg-[#5e6ad2] text-white shadow-sm'
                    : 'bg-[#141516] border border-[#23252a] text-[#8a8f98] hover:text-[#f7f8f8]'
                }`}
              >
                {t.cat}
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="pet-calendar-years" className="block text-xs uppercase font-medium text-[#8a8f98] tracking-wider mb-2">
              {t.petAge}
            </label>
            <input
              id="pet-calendar-years"
              aria-label={t.petAge}
              type="number"
              min="0.5"
              step="0.5"
              max="30"
              value={petYears}
              onChange={(e) => {
                const val = (e.target as HTMLInputElement).value;
                setPetYears(val);
                setResult(calculatePetAge(species, parseFloat(val) || 1, dogSize));
              }}
              className="w-full px-3 py-2 text-center rounded-[8px] border border-[#23252a] bg-[#010102] text-[#f7f8f8] text-sm font-mono focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5e6ad2]"
            />
          </div>

          {species === 'dog' && (
            <div>
              <label htmlFor="dog-weight-size" className="block text-xs uppercase font-medium text-[#8a8f98] tracking-wider mb-2">
                {t.dogSize}
              </label>
              <select
                id="dog-weight-size"
                aria-label={t.dogSize}
                value={dogSize}
                onChange={(e) => {
                  const val = (e.target as HTMLSelectElement).value as DogSize;
                  setDogSize(val);
                  setResult(calculatePetAge('dog', parseFloat(petYears) || 1, val));
                }}
                className="w-full px-3 py-2 rounded-[8px] border border-[#23252a] bg-[#010102] text-[#f7f8f8] text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5e6ad2]"
              >
                <option value="small" className="bg-[#0f1011]">{t.small}</option>
                <option value="medium" className="bg-[#0f1011]">{t.medium}</option>
                <option value="large" className="bg-[#0f1011]">{t.large}</option>
                <option value="giant" className="bg-[#0f1011]">{t.giant}</option>
              </select>
            </div>
          )}
        </div>
      </div>

      {result && (
        <div className="bg-[#0f1011] border border-[#23252a] rounded-[12px] p-6 sm:p-8 text-[#f7f8f8] space-y-4">
          <div className="text-xs uppercase tracking-wider font-mono text-[#5e6ad2] font-semibold">
            {t.equivAge}
          </div>
          <div className="text-3xl sm:text-5xl font-mono font-semibold tracking-tight">
            &asymp; {result.humanYears} <span className="text-sm sm:text-base font-normal text-[#8a8f98]">{t.humanYears}</span>
          </div>
          <div className="pt-4 text-xs text-[#8a8f98] border-t border-[#18191a] flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-[#d0d6e0] font-medium">{t.vetStage}</span> {result.lifeStage}
            </div>
            <div className="font-mono text-[#62666d]">{t.standard} {result.guidelinesSource}</div>
          </div>
        </div>
      )}

      {result && (
        <InterestingFactsCard days={Math.round(result.humanYears * 365.25)} lang={lang} />
      )}
    </div>
  );
}
