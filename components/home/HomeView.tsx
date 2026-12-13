'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  FileText,
  Landmark,
  MapPin,
  ShieldCheck,
  UserPlus,
  Users,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useAppState } from '@/components/providers/AppStateProvider';
import { ASPIRANTS, COUNTIES } from '@/lib/kenya-data';
import { UI_COPY, t } from '@/lib/i18n';
import { UI_IMAGES } from '@/lib/ui-assets';
import { formatDaysRemaining } from '@/lib/rules-engine';
import { formatPrivacyCount } from '@/lib/charter';

export function HomeView() {
  const { state } = useAppState();
  const lang = state.lang;

  const featuredAspirants = ASPIRANTS.slice(0, 3);
  const daysToFinanceDeadline = formatDaysRemaining('2027-02-10', '2026-12-11');
  const totalMembers = COUNTIES.reduce((acc, c) => acc + c.memberCount, 0);

  return (
    <div className="space-y-14 sm:space-y-20">
      {/* Hero Section: Matches mockup hero framing with measured contrast scrim */}
      <section className="relative overflow-hidden bg-[#0A0A0A] text-white">
        <div className="relative min-h-[460px] sm:min-h-[540px] max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Background Photographic Canvas */}
          {!state.dataSaver && (
            <div className="absolute inset-0 z-0">
              <Image
                src={UI_IMAGES.rally}
                alt="Kenyan independent civic leader speaking at an open community forum"
                fill
                sizes="100vw"
                priority
                referrerPolicy="no-referrer"
                className="object-cover object-center opacity-55"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/75 to-black/35" />
            </div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="relative z-10 lg:col-span-7 space-y-6"
          >
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#7BCB7E]">
              {lang === 'en'
                ? 'KENYA NON-PARTISAN CIVIC MOVEMENT · 47 COUNTIES'
                : 'VUGUVUGU HURU LA KIRAIA KENYA · KAUNTI 47'}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] text-white">
              {t(UI_COPY.hero.title, lang)}
            </h1>
            <p className="text-base sm:text-lg text-neutral-200 max-w-xl leading-relaxed">
              {t(UI_COPY.hero.subtitle, lang)}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              {!state.minimalView && (
                <Link
                  href="/join"
                  className="min-h-[44px] px-6 py-3 rounded-xl bg-[#BB0000] hover:bg-[#8F0000] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
                >
                  <span>{t(UI_COPY.hero.ctaPrimary, lang)}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )}
              <Link
                href="/charter"
                className={`min-h-[44px] px-6 py-3 rounded-xl text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors ${
                  state.minimalView
                    ? 'bg-[#BB0000] hover:bg-[#8F0000]'
                    : 'border border-white/40 bg-black/40 hover:bg-black/60'
                }`}
              >
                <span>{t(UI_COPY.hero.ctaSecondary, lang)}</span>
                {state.minimalView && <ArrowRight className="w-4 h-4" />}
              </Link>
            </div>
          </motion.div>

          {/* Compact Right-Hand Statutory Countdown Card (Desktop) */}
          <div className="relative z-10 lg:col-span-5 lg:justify-self-end w-full max-w-md">
            <div className="rounded-2xl bg-black/75 backdrop-blur-md border border-white/15 p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between text-xs text-neutral-300">
                <span className="font-semibold text-[#FF9A9A]">
                  {lang === 'en' ? 'NEXT STATUTORY MILESTONE' : 'TAREHE MUHIMU IJAYO'}
                </span>
                <span className="font-mono-tabular">{daysToFinanceDeadline} days left</span>
              </div>
              <h2 className="font-display text-lg font-bold text-white">
                {lang === 'en'
                  ? 'Campaign Finance Account & Phase 1 Launch'
                  : 'Akaunti ya Fedha za Kampeni'}
              </h2>
              <p className="text-xs text-neutral-300 leading-relaxed">
                {lang === 'en'
                  ? 'Independent aspirants must open a dedicated campaign bank account and file details ahead of 10 February 2027 [VERIFY].'
                  : 'Wagombea huru lazima wafungue akaunti maalum ya kampeni kabla ya 10 Februari 2027.'}
              </p>
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10 text-center">
                <div>
                  <div className="font-display text-xl font-bold tabular-nums text-white">
                    {state.signatories.filter((s) => !s.withdrawnAt).length.toLocaleString('en-KE')}
                  </div>
                  <div className="text-[11px] text-neutral-400">
                    {lang === 'en' ? 'Charter Signers' : 'Waliosaini'}
                  </div>
                </div>
                <div>
                  <div className="font-display text-xl font-bold tabular-nums text-white">
                    {totalMembers.toLocaleString('en-KE')}
                  </div>
                  <div className="text-[11px] text-neutral-400">
                    {lang === 'en' ? 'Members' : 'Wanachama'}
                  </div>
                </div>
                <div>
                  <div className="font-display text-xl font-bold tabular-nums text-[#7BCB7E]">
                    47
                  </div>
                  <div className="text-[11px] text-neutral-400">
                    {lang === 'en' ? 'Counties' : 'Kaunti'}
                  </div>
                </div>
              </div>
              <Link
                href={state.minimalView ? '/charter' : '/portal?tab=qualify'}
                className="w-full min-h-[42px] rounded-xl bg-[#006600] hover:bg-[#004D00] text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <span>
                  {state.minimalView
                    ? lang === 'en'
                      ? 'Read The Independents Charter 2027'
                      : 'Soma Mkataba wa Wahuru 2027'
                    : lang === 'en'
                      ? 'Open Qualify Compliance Roadmap'
                      : 'Fungua Mwongozo wa Kufuzu'}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
        <div className="flag-band" aria-hidden="true" />
      </section>

      {/* Quick Action Cards (Hides locked modules in Minimal View) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 -mt-6 relative z-20">
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 ${
            state.minimalView ? 'lg:grid-cols-2' : 'lg:grid-cols-4'
          } gap-4`}
        >
          {!state.minimalView && (
            <Link
              href="/join"
              className="group rounded-2xl bg-[var(--color-surface-elevated)] border border-[var(--color-border)] p-5 hover:border-[var(--green-600)] transition-colors flex flex-col justify-between gap-3"
            >
              <div className="w-11 h-11 rounded-xl bg-[var(--green-50)] text-[var(--green-600)] flex items-center justify-center">
                <UserPlus className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-display text-base font-bold text-[var(--color-ink)] group-hover:text-[var(--green-600)] transition-colors">
                  {t(UI_COPY.quickCards.joinTitle, lang)}
                </h2>
                <p className="text-xs text-[var(--color-muted)] mt-1 leading-relaxed">
                  {t(UI_COPY.quickCards.joinDesc, lang)}
                </p>
              </div>
            </Link>
          )}

          <Link
            href="/charter"
            className="group rounded-2xl bg-[var(--color-surface-elevated)] border border-[var(--color-border)] p-5 hover:border-[var(--red-600)] transition-colors flex flex-col justify-between gap-3"
          >
            <div className="w-11 h-11 rounded-xl bg-[var(--red-50)] text-[var(--red-600)] flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display text-base font-bold text-[var(--color-ink)] group-hover:text-[var(--red-600)] transition-colors">
                {t(UI_COPY.quickCards.charterTitle, lang)}
              </h2>
              <p className="text-xs text-[var(--color-muted)] mt-1 leading-relaxed">
                {t(UI_COPY.quickCards.charterDesc, lang)}
              </p>
            </div>
          </Link>

          {state.minimalView ? (
            <Link
              href="/orip"
              className="group rounded-2xl bg-[var(--color-surface-elevated)] border border-[var(--color-border)] p-5 hover:border-[var(--green-600)] transition-colors flex flex-col justify-between gap-3"
            >
              <div className="w-11 h-11 rounded-xl bg-[var(--green-50)] text-[var(--green-600)] flex items-center justify-center">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-display text-base font-bold text-[var(--color-ink)] group-hover:text-[var(--green-600)] transition-colors">
                  ORIP Register & Rules
                </h2>
                <p className="text-xs text-[var(--color-muted)] mt-1 leading-relaxed">
                  Explore voluntary verification standards, rules, and nomination guidance.
                </p>
              </div>
            </Link>
          ) : (
            <>
              <Link
                href="/aspirants"
                className="group rounded-2xl bg-[var(--color-surface-elevated)] border border-[var(--color-border)] p-5 hover:border-[var(--green-600)] transition-colors flex flex-col justify-between gap-3"
              >
                <div className="w-11 h-11 rounded-xl bg-[var(--green-50)] text-[var(--green-600)] flex items-center justify-center">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-display text-base font-bold text-[var(--color-ink)] group-hover:text-[var(--green-600)] transition-colors">
                    {t(UI_COPY.quickCards.aspirantsTitle, lang)}
                  </h2>
                  <p className="text-xs text-[var(--color-muted)] mt-1 leading-relaxed">
                    {t(UI_COPY.quickCards.aspirantsDesc, lang)}
                  </p>
                </div>
              </Link>

              <Link
                href="/i-government"
                className="group rounded-2xl bg-[var(--color-surface-elevated)] border border-[var(--color-border)] p-5 hover:border-[var(--red-600)] transition-colors flex flex-col justify-between gap-3"
              >
                <div className="w-11 h-11 rounded-xl bg-[var(--red-50)] text-[var(--red-600)] flex items-center justify-center">
                  <Landmark className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-display text-base font-bold text-[var(--color-ink)] group-hover:text-[var(--red-600)] transition-colors">
                    {t(UI_COPY.quickCards.igovTitle, lang)}
                  </h2>
                  <p className="text-xs text-[var(--color-muted)] mt-1 leading-relaxed">
                    {t(UI_COPY.quickCards.igovDesc, lang)}
                  </p>
                </div>
              </Link>
            </>
          )}
        </div>
      </section>

      {/* Featured Aspirants Showcase (Hidden in Minimal View) */}
      {!state.minimalView && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[var(--green-600)]">
                {lang === 'en' ? 'NATIONAL DIRECTORY PREVIEW' : 'ORODHA YA KITAIFA'}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight mt-1">
                {lang === 'en' ? 'Real Leaders, People’s Champions' : 'Viongozi Huru, Watetezi wa Watu'}
              </h2>
            </div>
            <Link
              href="/aspirants"
              className="text-sm font-semibold text-[var(--green-600)] hover:underline inline-flex items-center gap-1"
            >
              <span>{lang === 'en' ? 'Browse all aspirants' : 'Tazama wagombea wote'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredAspirants.map((asp, idx) => (
              <article
                key={asp.id}
                className="rounded-2xl bg-[var(--color-surface-elevated)] border border-[var(--color-border)] overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[4/3] bg-[var(--color-surface)]">
                  {!state.dataSaver ? (
                    <Image
                      src={UI_IMAGES[asp.imageKey]}
                      alt={`${asp.name} — ${asp.countyName} ${asp.seatLabel.en}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      referrerPolicy="no-referrer"
                      className="object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-sm font-semibold text-[var(--color-muted)]">
                      {asp.name} (Data Saver)
                    </div>
                  )}
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 text-xs text-[var(--green-600)] font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      <span>{t(UI_COPY.common.verifiedIndependent, lang)}</span>
                      {idx === 0 && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[var(--color-muted)]">Charter Signed</span>
                        </>
                      )}
                    </div>
                    <h3 className="font-display text-lg font-bold text-[var(--color-ink)]">
                      {asp.name}
                    </h3>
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
        </section>
      )}

      {/* Four Flagships Architecture Grid + County Representation */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-5">
          <div>
            <p className="text-xs font-semibold text-[var(--red-600)]">
              {lang === 'en' ? 'FOUR INTERCONNECTED FLAGSHIPS' : 'MIRADI MINNE MIKUU'}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight mt-1">
              {lang === 'en'
                ? 'One Civic Architecture from Discernment to Governance'
                : 'Mfumo Mmoja Kuanzia Maamuzi Hadi Uongozi'}
            </h2>
          </div>

          <div className="divide-y divide-[var(--color-border)] border border-[var(--color-border)] rounded-2xl bg-[var(--color-surface-elevated)]">
            {[
              {
                num: '01.',
                title: 'The Independents Charter 2027',
                desc: '10 binding articles, Preamble, and Schedules A–C convened by the Independent Candidates Caucus with SHA-256 verification and Pledge Cards.',
                href: '/charter',
                icon: ShieldCheck,
              },
              {
                num: '02.',
                title: 'ORIP — Voluntary Register & Rules Engine',
                desc: 'Versioned IEBC compliance rules, personalised nomination checklists, challenges register, and secretariat console.',
                href: '/orip',
                icon: Building2,
              },
              {
                num: '03.',
                title: 'i-Government — Citizen Participation',
                desc: 'Ward & national forums, clause-by-clause policy voting, petitions, geotagged feedback cases, and ranked leader Q&A.',
                href: '/i-government',
                icon: Landmark,
              },
              {
                num: '04.',
                title: 'Qualify, Campaign & Constellations Portal',
                desc: 'Offline-first supporter signature drive, double-entry finance ledger, Mandate Guard, and cross-level resource sharing.',
                href: '/portal',
                icon: Calendar,
              },
            ]
              .filter((item) => !state.minimalView || (item.href !== '/i-government' && item.href !== '/portal'))
              .map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="p-5 flex items-start justify-between gap-4 hover:bg-[var(--color-surface)] transition-colors first:rounded-t-2xl last:rounded-b-2xl"
                >
                  <div className="flex items-start gap-4">
                    <span className="font-mono-tabular text-sm font-bold text-[var(--green-600)] pt-0.5">
                      {item.num}
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-[var(--color-ink)]">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[var(--color-muted)] mt-1 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                  <Icon className="w-5 h-5 text-[var(--color-muted)] shrink-0 mt-1" />
                </Link>
              );
            })}
          </div>
        </div>

        {/* County Presence Snapshot (with Privacy Suppression <5 rule) */}
        <div className="lg:col-span-5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display text-lg font-bold">County Presence</h3>
              <p className="text-xs text-[var(--color-muted)]">
                Opted-in verified independents & member counts
              </p>
            </div>
            <MapPin className="w-5 h-5 text-[var(--green-600)]" />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border)] text-left text-xs text-[var(--color-muted)]">
                  <th className="py-2 font-semibold">County</th>
                  <th className="py-2 font-semibold text-right">Members</th>
                  <th className="py-2 font-semibold text-right">Independents</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                {COUNTIES.slice(0, 6).concat(COUNTIES[COUNTIES.length - 1]).map((c) => (
                  <tr key={c.id} className="hover:bg-[var(--color-surface)]">
                    <td className="py-2.5 font-medium">{c.name}</td>
                    <td className="py-2.5 text-right tabular-nums text-[var(--color-muted)]">
                      {formatPrivacyCount(c.memberCount, lang)}
                    </td>
                    <td className="py-2.5 text-right tabular-nums font-semibold text-[var(--green-600)]">
                      {formatPrivacyCount(c.verifiedIndependents, lang)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[11px] text-[var(--color-muted)]">
            Privacy rule: county counts strictly below 5 display as &ldquo;Fewer than 5&rdquo; to prevent re-identification.
          </p>
        </div>
      </section>
    </div>
  );
}
