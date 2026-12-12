'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Search } from 'lucide-react';
import { useAppState } from '@/components/providers/AppStateProvider';
import { ASPIRANTS, COUNTIES } from '@/lib/kenya-data';
import { UI_COPY, t } from '@/lib/i18n';
import { UI_IMAGES } from '@/lib/ui-assets';
import type { SeatLevel } from '@/lib/types';

export function AspirantsDirectoryView() {
  const { state } = useAppState();
  const lang = state.lang;

  const [countyFilter, setCountyFilter] = useState('all');
  const [seatFilter, setSeatFilter] = useState<'all' | SeatLevel>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return ASPIRANTS.filter((asp) => {
      if (countyFilter !== 'all' && asp.countyName !== countyFilter) return false;
      if (seatFilter !== 'all' && asp.seat !== seatFilter) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        return (
          asp.name.toLowerCase().includes(q) ||
          asp.countyName.toLowerCase().includes(q) ||
          asp.bio.en.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [countyFilter, seatFilter, query]);

  return (
    <div className="space-y-8">
      {/* Banner Matching Mockup "Our Aspirants" */}
      <section className="relative bg-[#0B0B0B] text-white overflow-hidden">
        {!state.dataSaver && (
          <div className="absolute inset-0">
            <Image
              src={UI_IMAGES.skyline}
              alt="Nairobi Kenya skyline"
              fill
              priority
              sizes="100vw"
              referrerPolicy="no-referrer"
              className="object-cover opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/60 to-black/50" />
          </div>
        )}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-2">
          <p className="text-xs font-semibold text-[#7BCB7E]">
            ORIP NATIONAL DIRECTORY · OPTED-IN VERIFIED INDEPENDENTS
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold">
            {lang === 'en' ? 'Our Aspirants' : 'Wagombea Wetu'}
          </h1>
          <p className="text-sm sm:text-base text-neutral-200 max-w-2xl">
            {lang === 'en'
              ? 'Real Leaders, People’s Champions. Equal profile templates for every verified independent—no paid placement.'
              : 'Viongozi Halisi, Watetezi wa Wananchi. Kila mgombea ana nafasi sawa bila upendeleo wa malipo.'}
          </p>
        </div>
        <div className="flag-band flag-band-thin relative" aria-hidden="true" />
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
        {/* Filter Bar */}
        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-center">
          <div className="relative">
            <Search className="w-4 h-4 text-[var(--color-muted)] absolute left-3 top-3.5" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name or county…"
              aria-label="Search aspirants"
              className="w-full h-11 pl-9 pr-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-sm"
            />
          </div>

          <select
            aria-label="Filter by County"
            value={countyFilter}
            onChange={(e) => setCountyFilter(e.target.value)}
            className="h-11 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-sm"
          >
            <option value="all">All Counties</option>
            {COUNTIES.map((c) => (
              <option key={c.id} value={c.name}>
                {c.name} County
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by Elective Position"
            value={seatFilter}
            onChange={(e) => setSeatFilter(e.target.value as 'all' | SeatLevel)}
            className="h-11 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-sm"
          >
            <option value="all">All Positions</option>
            <option value="governor">Governor</option>
            <option value="senator">Senator</option>
            <option value="woman_rep">Woman Representative</option>
            <option value="mp">Member of Parliament (MP)</option>
            <option value="mca">MCA</option>
          </select>

          <button
            type="button"
            onClick={() => {
              setCountyFilter('all');
              setSeatFilter('all');
              setQuery('');
            }}
            className="h-11 px-4 rounded-xl bg-[var(--green-600)] hover:bg-[var(--green-700)] text-[var(--on-green)] text-sm font-semibold cursor-pointer"
          >
            Reset Filters ({filtered.length})
          </button>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-[var(--color-border)] p-10 text-center space-y-2">
            <p className="font-display text-lg font-bold">No aspirants match those filters</p>
            <p className="text-sm text-[var(--color-muted)]">
              Try clearing the county or elective position filter.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((asp) => (
              <article
                key={asp.id}
                className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[4/3] bg-[var(--color-surface)]">
                  {!state.dataSaver ? (
                    <Image
                      src={UI_IMAGES[asp.imageKey]}
                      alt={`${asp.name} portrait`}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      referrerPolicy="no-referrer"
                      className="object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-sm font-semibold text-[var(--color-muted)]">
                      {asp.name}
                    </div>
                  )}
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--green-600)]">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{t(UI_COPY.common.verifiedIndependent, lang)}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[var(--color-muted)]">{asp.symbolName}</span>
                    </div>
                    <h2 className="font-display text-lg font-bold">{asp.name}</h2>
                    <p className="text-xs text-[var(--color-muted)]">
                      {asp.countyName} County · {t(asp.seatLabel, lang)}
                    </p>
                    <p className="text-sm text-[var(--color-muted)] line-clamp-2 pt-1">
                      {t(asp.bio, lang)}
                    </p>
                  </div>

                  <Link
                    href={`/aspirants/${asp.slug}`}
                    className="min-h-[44px] w-full rounded-xl bg-[var(--green-600)] hover:bg-[var(--green-700)] text-[var(--on-green)] text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
                  >
                    <span>{t(UI_COPY.common.viewProfile, lang)}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
