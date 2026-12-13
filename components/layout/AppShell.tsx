'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Building2,
  FileCheck2,
  Globe,
  Home,
  LayoutDashboard,
  Laptop,
  Moon,
  ShieldCheck,
  SlidersHorizontal,
  Sun,
  Users,
  WifiOff,
  X,
} from 'lucide-react';
import { useAppState } from '@/components/providers/AppStateProvider';
import { UI_COPY, t } from '@/lib/i18n';
import { isRouteLockedInMinimalView } from '@/lib/admin';

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const {
    state,
    themePreference,
    resolvedTheme,
    setThemePreference,
    cycleTheme,
    setLang,
    toggleDataSaver,
    toggleOfflineSimulated,
    syncOfflineSignatures,
    resetDemoData,
  } = useAppState();

  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);

  const navItems = [
    { href: '/', label: t(UI_COPY.nav.home, state.lang), shortLabel: t(UI_COPY.nav.home, state.lang), icon: Home },
    { href: '/charter', label: t(UI_COPY.nav.charter, state.lang), shortLabel: t(UI_COPY.nav.charter, state.lang), icon: FileCheck2 },
    { href: '/orip', label: t(UI_COPY.nav.orip, state.lang), shortLabel: t(UI_COPY.nav.orip, state.lang), icon: Building2 },
    { href: '/i-government', label: t(UI_COPY.nav.igov, state.lang), shortLabel: t(UI_COPY.nav.igovShort, state.lang), icon: Globe },
    { href: '/aspirants', label: t(UI_COPY.nav.aspirants, state.lang), shortLabel: t(UI_COPY.nav.aspirants, state.lang), icon: Users },
    { href: '/portal', label: t(UI_COPY.nav.portal, state.lang), shortLabel: t(UI_COPY.nav.portal, state.lang), icon: LayoutDashboard },
  ];

  const desktopLinks = navItems
    .slice(1, 6)
    .filter((item) => !isRouteLockedInMinimalView(item.href, state.minimalView));
  const mobileBottomTabs = state.minimalView
    ? [
        navItems[0], // Home
        navItems[1], // Charter
        navItems[2], // ORIP
      ]
    : [
        navItems[0], // Home
        navItems[1], // Charter
        navItems[2], // ORIP
        navItems[3], // i-Gov
        navItems[5], // Portal
      ];

  const activeMobileTitle =
    navItems.find((item) =>
      item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)
    )?.label ||
    (pathname.startsWith('/join') ? t(UI_COPY.nav.join, state.lang) : t(UI_COPY.brand, state.lang));

  const queuedCount = state.signatures.filter((s) => s.syncStatus === 'queued_offline').length;

  const ThemeIcon =
    themePreference === 'system' ? Laptop : resolvedTheme === 'dark' ? Moon : Sun;
  const themeLabel =
    themePreference === 'system'
      ? `Theme: System (${resolvedTheme})`
      : themePreference === 'dark'
        ? 'Theme: Dark'
        : 'Theme: Light';

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-paper)] text-[var(--color-ink)]">
      {/* Desktop Header: 3-zone Top Bar Contract */}
      <header className="hidden md:block sticky top-0 z-40 bg-[var(--color-paper)]/95 backdrop-blur-md border-b border-[var(--color-border)]">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark (single line) */}
          <Link
            href="/"
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--green-600)] rounded"
          >
            <span
              aria-hidden="true"
              className="inline-flex h-6 w-2 rounded-xs overflow-hidden flex-col"
            >
              <span className="flex-1 bg-black dark:bg-neutral-300" />
              <span className="flex-1 bg-[var(--red-600)]" />
              <span className="flex-1 bg-[var(--green-600)]" />
            </span>
            <span className="font-display text-lg font-bold tracking-tight text-[var(--color-ink)]">
              {t(UI_COPY.brand, state.lang)}
            </span>
          </Link>

          {/* Zone 2: 5 Single-Line Navigation Links */}
          <nav aria-label="Main navigation" className="flex items-center gap-6">
            {desktopLinks.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
                    active
                      ? 'border-[var(--green-600)] text-[var(--color-ink)] font-semibold'
                      : 'border-transparent text-[var(--color-muted)] hover:text-[var(--color-ink)] hover:border-[var(--color-border)]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Theme/Language Accessibility + Primary Action */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={cycleTheme}
              aria-label={themeLabel}
              title={themeLabel}
              className="h-10 px-3 inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-paper)] text-xs font-semibold text-[var(--color-ink)] hover:bg-[var(--color-surface)] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ThemeIcon className="w-4 h-4 shrink-0" />
              <span className="hidden lg:inline capitalize">{themePreference}</span>
            </button>

            <button
              type="button"
              onClick={() => setLang(state.lang === 'en' ? 'sw' : 'en')}
              aria-label={`Switch language (current: ${state.lang === 'en' ? 'English' : 'Kiswahili'})`}
              className="h-10 px-3 inline-flex items-center rounded-lg border border-[var(--color-border)] bg-[var(--color-paper)] text-xs font-semibold text-[var(--color-ink)] hover:bg-[var(--color-surface)] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {state.lang === 'en' ? 'EN / SW' : 'SW / EN'}
            </button>

            {!state.minimalView && (
              <Link
                href="/join"
                className="h-10 px-4 inline-flex items-center justify-center rounded-lg bg-[var(--green-600)] hover:bg-[var(--green-700)] text-[var(--on-green)] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                {t(UI_COPY.nav.join, state.lang)}
              </Link>
            )}
          </div>
        </div>
        <div className="flag-band flag-band-thin" aria-hidden="true" />
      </header>

      {/* Mobile Compact Top App Bar (56px) */}
      <header className="md:hidden sticky top-0 z-40 bg-[var(--color-paper)]/95 backdrop-blur-md border-b border-[var(--color-border)]">
        <div className="h-14 px-4 flex items-center justify-between gap-3">
          <Link
            href="/"
            className="flex items-center gap-2 min-h-[44px] whitespace-nowrap shrink-0"
            aria-label={t(UI_COPY.brand, state.lang)}
          >
            <span
              aria-hidden="true"
              className="inline-flex h-5 w-1.5 rounded-xs overflow-hidden flex-col"
            >
              <span className="flex-1 bg-black dark:bg-neutral-300" />
              <span className="flex-1 bg-[var(--red-600)]" />
              <span className="flex-1 bg-[var(--green-600)]" />
            </span>
            <span className="font-display text-sm font-bold tracking-tight">
              {t(UI_COPY.brand, state.lang)}
            </span>
          </Link>

          <span className="text-sm font-semibold truncate text-[var(--color-muted)]">
            {activeMobileTitle}
          </span>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={cycleTheme}
              aria-label={themeLabel}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-[var(--color-ink)] hover:bg-[var(--color-surface)] transition-colors cursor-pointer"
            >
              <ThemeIcon className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setMobileSheetOpen(true)}
              aria-label="Open platform menu and preferences"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-[var(--color-ink)] hover:bg-[var(--color-surface)] transition-colors cursor-pointer"
            >
              <SlidersHorizontal className="w-5 h-5" />
            </button>
          </div>
        </div>
        <div className="flag-band flag-band-thin" aria-hidden="true" />
      </header>

      {/* Active Offline / Queued Sync Banner */}
      {(state.offlineSimulated || queuedCount > 0) && (
        <div className="bg-[var(--red-50)] border-b border-[var(--red-600)]/30 px-4 py-2 text-xs sm:text-sm">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-[var(--red-700)] dark:text-[var(--red-600)] font-medium">
              <WifiOff className="w-4 h-4 shrink-0" />
              <span>
                {state.offlineSimulated
                  ? 'Offline Field Mode active — captures are queued safely in your device outbox.'
                  : `${queuedCount} offline signature capture(s) ready to sync.`}
              </span>
            </div>
            <button
              type="button"
              onClick={() => syncOfflineSignatures()}
              className="px-3 py-1 rounded-md bg-[var(--green-600)] text-[var(--on-green)] font-semibold text-xs cursor-pointer"
            >
              Sync Outbox ({queuedCount})
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 pb-24 md:pb-12">{children}</main>

      {/* Quiet Footer */}
      <footer className="hidden md:block bg-[#0B0B0B] text-white mt-auto">
        <div className="flag-band" aria-hidden="true" />
        <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 space-y-2">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="inline-flex h-6 w-2 rounded-xs overflow-hidden flex-col">
                <span className="flex-1 bg-white" />
                <span className="flex-1 bg-[#BB0000]" />
                <span className="flex-1 bg-[#4CAF50]" />
              </span>
              <span className="font-display text-lg font-bold">The Independents</span>
            </div>
            <p className="text-xs text-neutral-400">
              {t(UI_COPY.tagline, state.lang)} · Non-partisan civic headquarters for Kenya.
            </p>
          </div>

          <div className="lg:col-span-4 text-center">
            <p className="font-display text-base font-semibold tracking-wide text-neutral-100">
              {t(UI_COPY.motto, state.lang)}
            </p>
            <p className="text-xs text-neutral-400 mt-1">
              A United Kenya · A Brighter Future
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-wrap items-center justify-end gap-4 text-xs text-neutral-300">
            <Link href="/charter" className="hover:text-white transition-colors">
              Charter
            </Link>
            <Link href="/orip" className="hover:text-white transition-colors">
              ORIP
            </Link>
            {!state.minimalView && (
              <>
                <Link href="/i-government" className="hover:text-white transition-colors">
                  i-Government
                </Link>
                <Link href="/aspirants" className="hover:text-white transition-colors">
                  Aspirants
                </Link>
                <Link href="/portal" className="hover:text-white transition-colors">
                  Portal
                </Link>
                <Link href="/admin" className="hover:text-white transition-colors">
                  Admin
                </Link>
                {state.adminAuthenticated && (
                  <button
                    type="button"
                    onClick={resetDemoData}
                    className="px-2.5 py-1.5 rounded border border-neutral-700 text-neutral-300 hover:text-white hover:border-neutral-500 transition-colors cursor-pointer"
                  >
                    Reset Demo Data
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      </footer>

      {/* Mobile Fixed Bottom Tab Navigation Bar (64px) */}
      <nav
        aria-label="Mobile bottom navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[var(--color-paper)]/95 backdrop-blur-md border-t border-[var(--color-border)] pb-safe"
      >
        <div className={`grid ${mobileBottomTabs.length === 3 ? 'grid-cols-3' : 'grid-cols-5'} h-16 items-center`}>
          {mobileBottomTabs.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === '/'
                ? pathname === '/'
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 transition-colors ${
                  active
                    ? 'text-[var(--green-600)] font-semibold'
                    : 'text-[var(--color-muted)] hover:text-[var(--color-ink)]'
                }`}
              >
                <Icon className="w-5 h-5" strokeWidth={active ? 2.4 : 1.9} />
                <span className="text-[11px] leading-tight whitespace-nowrap">
                  {item.shortLabel}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Mobile Preferences & Quick Navigation Bottom Sheet */}
      {mobileSheetOpen && (
        <div
          className="md:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end"
          role="dialog"
          aria-modal="true"
          aria-label="Platform settings and quick navigation"
        >
          <div className="w-full bg-[var(--color-paper)] text-[var(--color-ink)] rounded-t-3xl border-t border-[var(--color-border)] p-5 space-y-5 max-h-[85vh] overflow-y-auto">
            <div className="w-10 h-1.5 rounded-full bg-[var(--color-border)] mx-auto" />
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold">Preferences & Directory</h2>
              <button
                type="button"
                onClick={() => setMobileSheetOpen(false)}
                aria-label="Close menu"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full hover:bg-[var(--color-surface)] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Theme Selection (System / Light / Dark) */}
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[var(--color-muted)]">
                Appearance (syncs with device system settings)
              </p>
              <div className="grid grid-cols-3 gap-2">
                {(['system', 'light', 'dark'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setThemePreference(mode)}
                    className={`min-h-[44px] px-3 rounded-xl border text-xs font-semibold capitalize flex items-center justify-center gap-1.5 cursor-pointer ${
                      themePreference === mode
                        ? 'bg-[var(--green-600)] text-[var(--on-green)] border-[var(--green-600)]'
                        : 'border-[var(--color-border)] bg-[var(--color-surface)]'
                    }`}
                  >
                    {mode === 'system' ? (
                      <Laptop className="w-4 h-4" />
                    ) : mode === 'dark' ? (
                      <Moon className="w-4 h-4" />
                    ) : (
                      <Sun className="w-4 h-4" />
                    )}
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            {/* Language & Low-Data Modes */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setLang(state.lang === 'en' ? 'sw' : 'en')}
                className="min-h-[44px] px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer"
              >
                <Globe className="w-4 h-4 text-[var(--green-600)]" />
                {state.lang === 'en' ? 'Lugha: Kiswahili' : 'Language: English'}
              </button>
              <button
                type="button"
                onClick={toggleDataSaver}
                className={`min-h-[44px] px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer ${
                  state.dataSaver
                    ? 'bg-[var(--green-50)] border-[var(--green-600)] text-[var(--green-700)]'
                    : 'border-[var(--color-border)] bg-[var(--color-surface)]'
                }`}
              >
                Data Saver: {state.dataSaver ? 'ON' : 'OFF'}
              </button>
            </div>

            {/* Quick Links */}
            <div className="space-y-2 pt-1">
              {!state.minimalView && (
                <>
                  <Link
                    href="/aspirants"
                    onClick={() => setMobileSheetOpen(false)}
                    className="min-h-[44px] w-full px-4 rounded-xl border border-[var(--color-border)] flex items-center justify-between text-sm font-semibold"
                  >
                    <span>National Aspirants Directory</span>
                    <Users className="w-4 h-4 text-[var(--green-600)]" />
                  </Link>
                  <Link
                    href="/admin"
                    onClick={() => setMobileSheetOpen(false)}
                    className="min-h-[44px] w-full px-4 rounded-xl border border-[var(--color-border)] flex items-center justify-between text-sm font-semibold"
                  >
                    <span>Admin Controls</span>
                    <ShieldCheck className="w-4 h-4 text-[var(--green-600)]" />
                  </Link>
                  <Link
                    href="/join"
                    onClick={() => setMobileSheetOpen(false)}
                    className="min-h-[44px] w-full px-4 rounded-xl bg-[var(--green-600)] text-[var(--on-green)] flex items-center justify-center text-sm font-semibold"
                  >
                    {t(UI_COPY.nav.join, state.lang)}
                  </Link>
                </>
              )}
              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={toggleOfflineSimulated}
                  className="text-xs font-medium text-[var(--color-muted)] underline cursor-pointer"
                >
                  {state.offlineSimulated ? 'Disable Offline Mode' : 'Test Offline Mode'}
                </button>
                {!state.minimalView && state.adminAuthenticated && (
                  <button
                    type="button"
                    onClick={() => {
                      resetDemoData();
                      setMobileSheetOpen(false);
                    }}
                    className="text-xs font-medium text-[var(--red-600)] underline cursor-pointer"
                  >
                    Reset Demo Data
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
