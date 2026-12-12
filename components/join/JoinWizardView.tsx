'use client';

import React, { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle2, Phone, ShieldCheck, UserPlus } from 'lucide-react';
import { useAppState } from '@/components/providers/AppStateProvider';
import { CONSTITUENCIES, COUNTIES, WARDS } from '@/lib/kenya-data';
import { normalizeKenyaPhone } from '@/lib/charter';
import type { MemberProfile, SeatLevel } from '@/lib/types';

export function JoinWizardView() {
  const router = useRouter();
  const { state, updateProfile, setLang } = useAppState();

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [phoneInput, setPhoneInput] = useState(state.profile.phone || '+254712345678');
  const [otpInput, setOtpInput] = useState('482910');
  const [otpSent, setOtpSent] = useState(false);

  const [fullName, setFullName] = useState(state.profile.fullName);
  const [countyId, setCountyId] = useState<number>(state.profile.countyId || 47);
  const [constituencyId, setConstituencyId] = useState<number>(state.profile.constituencyId || 4701);
  const [wardId, setWardId] = useState<number>(state.profile.wardId || 47011);

  const [category, setCategory] = useState<MemberProfile['category']>(state.profile.category);
  const [seatSought, setSeatSought] = useState<SeatLevel>(state.profile.seatSought || 'mca');
  const [partyLeftOn, setPartyLeftOn] = useState(state.profile.partyLeftOn || '2026-08-15');

  const [consentData, setConsentData] = useState(true);
  const [consentComms, setConsentComms] = useState(true);
  const [consentPublic, setConsentPublic] = useState(false); // Opt-in off by default per spec §6.1 A1
  const [error, setError] = useState('');

  const availableConstituencies = useMemo(
    () => CONSTITUENCIES.filter((c) => c.countyId === countyId),
    [countyId]
  );

  const availableWards = useMemo(
    () => WARDS.filter((w) => w.constituencyId === constituencyId),
    [constituencyId]
  );

  const handleStep1 = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const norm = normalizeKenyaPhone(phoneInput);
    if (!norm.valid) {
      setError(norm.error || 'Invalid Kenyan phone number.');
      return;
    }
    if (!otpSent) {
      setPhoneInput(norm.normalized);
      setOtpSent(true);
      return;
    }
    if (otpInput.trim().length < 4) {
      setError('Enter the verification OTP sent to your phone.');
      return;
    }
    setStep(2);
  };

  const handleComplete = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!consentData) {
      setError('Data processing consent is required to create your member account.');
      return;
    }
    updateProfile({
      phone: phoneInput,
      fullName: fullName.trim() || state.profile.fullName,
      displayName: (fullName.trim() || state.profile.fullName).split(' ').slice(0, 2).join(' '),
      countyId,
      constituencyId,
      wardId,
      category,
      seatSought: category === 'aspirant' || category === 'leader' ? seatSought : undefined,
      partyLeftOn: category === 'aspirant' || category === 'leader' ? partyLeftOn : undefined,
      identityLevel: category === 'citizen' ? 'L2' : 'L3',
      consents: {
        dataProcessing: consentData,
        communications: consentComms,
        publicListing: consentPublic,
        sharePledgesWithCampaign: false,
      },
    });
    router.push('/portal');
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <div className="space-y-2 text-center">
        <p className="text-xs font-semibold text-[var(--green-600)]">
          A1 ONBOARDING · UNDER 3 MINUTES ON 3G
        </p>
        <h1 className="font-display text-3xl font-bold">Join The Independents</h1>
        <p className="text-sm text-[var(--color-muted)]">
          One unified registration flow for Citizens (Raia), Aspirants, Sitting Leaders, Allies, and Institutions.
        </p>
      </div>

      {/* Stepper Indicator */}
      <div className="grid grid-cols-4 gap-2 text-center text-xs">
        {['1. Phone OTP', '2. Ward Profile', '3. Category', '4. Consents'].map((label, idx) => {
          const active = step === idx + 1;
          const done = step > idx + 1;
          return (
            <div
              key={label}
              className={`py-2 px-1 rounded-xl border font-semibold ${
                active
                  ? 'border-[var(--green-600)] bg-[var(--green-50)] text-[var(--green-700)]'
                  : done
                    ? 'border-[var(--green-600)] text-[var(--green-600)]'
                    : 'border-[var(--color-border)] text-[var(--color-muted)]'
              }`}
            >
              {label}
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-6 space-y-5">
        {step === 1 && (
          <form onSubmit={handleStep1} className="space-y-4">
            <div className="flex items-center gap-2">
              <Phone className="w-5 h-5 text-[var(--green-600)]" />
              <h2 className="font-display text-lg font-bold">Verify Kenyan Phone Number</h2>
            </div>
            <div className="space-y-1.5">
              <label htmlFor="join-phone" className="text-xs font-semibold">
                Mobile Number (+254)
              </label>
              <input
                id="join-phone"
                type="tel"
                value={phoneInput}
                onChange={(e) => setPhoneInput(e.target.value)}
                placeholder="+254712345678"
                className="w-full h-11 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-sm font-mono-tabular"
              />
            </div>

            {otpSent && (
              <div className="space-y-1.5">
                <label htmlFor="join-otp" className="text-xs font-semibold">
                  SMS OTP Code (Demo code prefilled)
                </label>
                <input
                  id="join-otp"
                  type="text"
                  value={otpInput}
                  onChange={(e) => setOtpInput(e.target.value)}
                  className="w-full h-11 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-sm font-mono-tabular"
                />
              </div>
            )}

            {error && <p className="text-xs font-semibold text-[var(--red-600)]">{error}</p>}

            <button
              type="submit"
              className="w-full min-h-[46px] rounded-xl bg-[var(--green-600)] text-[var(--on-green)] text-sm font-semibold cursor-pointer"
            >
              {otpSent ? 'Verify OTP & Continue' : 'Send Verification OTP'}
            </button>
          </form>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h2 className="font-display text-lg font-bold">Name, Language & Electoral Ward</h2>
            <div className="space-y-1.5">
              <label htmlFor="join-name" className="text-xs font-semibold">Full Name</label>
              <input
                id="join-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full h-11 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label htmlFor="join-lang" className="text-xs font-semibold">Preferred Language</label>
                <select
                  id="join-lang"
                  value={state.lang}
                  onChange={(e) => setLang(e.target.value as 'en' | 'sw')}
                  className="w-full h-11 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-sm"
                >
                  <option value="en">English</option>
                  <option value="sw">Kiswahili</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label htmlFor="join-county" className="text-xs font-semibold">County</label>
                <select
                  id="join-county"
                  value={countyId}
                  onChange={(e) => {
                    const nextCounty = Number(e.target.value);
                    setCountyId(nextCounty);
                    const firstConst = CONSTITUENCIES.find((c) => c.countyId === nextCounty);
                    if (firstConst) {
                      setConstituencyId(firstConst.id);
                      const firstWard = WARDS.find((w) => w.constituencyId === firstConst.id);
                      if (firstWard) setWardId(firstWard.id);
                    }
                  }}
                  className="w-full h-11 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-sm"
                >
                  {COUNTIES.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label htmlFor="join-const" className="text-xs font-semibold">Constituency</label>
                <select
                  id="join-const"
                  value={constituencyId}
                  onChange={(e) => {
                    const nextC = Number(e.target.value);
                    setConstituencyId(nextC);
                    const firstW = WARDS.find((w) => w.constituencyId === nextC);
                    if (firstW) setWardId(firstW.id);
                  }}
                  className="w-full h-11 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-sm"
                >
                  {availableConstituencies.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <label htmlFor="join-ward" className="text-xs font-semibold">Ward</label>
                <select
                  id="join-ward"
                  value={wardId}
                  onChange={(e) => setWardId(Number(e.target.value))}
                  className="w-full h-11 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-sm"
                >
                  {availableWards.map((w) => (
                    <option key={w.id} value={w.id}>{w.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="min-h-[44px] px-5 rounded-xl border border-[var(--color-border)] text-sm font-semibold cursor-pointer"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="flex-1 min-h-[44px] rounded-xl bg-[var(--green-600)] text-[var(--on-green)] text-sm font-semibold cursor-pointer"
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h2 className="font-display text-lg font-bold">Select Membership Category</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {[
                { id: 'citizen', label: 'Citizen (Raia)', desc: 'Participate in ward forums, budgets & Haki Points.' },
                { id: 'aspirant', label: 'Independent Aspirant', desc: 'Access Qualify roadmap, ORIP & campaign tools.' },
                { id: 'leader', label: 'Sitting Independent Leader', desc: 'Mandate Tracker & Office Desk.' },
                { id: 'ally', label: 'Ally / Professional / Vendor', desc: 'Offer legal, media, or verified vendor services.' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setCategory(opt.id as MemberProfile['category'])}
                  className={`p-3.5 rounded-xl border text-left cursor-pointer ${
                    category === opt.id
                      ? 'border-[var(--green-600)] bg-[var(--green-50)]'
                      : 'border-[var(--color-border)]'
                  }`}
                >
                  <p className="font-display text-sm font-bold">{opt.label}</p>
                  <p className="text-xs text-[var(--color-muted)] mt-0.5">{opt.desc}</p>
                </button>
              ))}
            </div>

            {(category === 'aspirant' || category === 'leader') && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[var(--color-border)]">
                <div className="space-y-1.5">
                  <label htmlFor="join-seat" className="text-xs font-semibold">Elective Seat</label>
                  <select
                    id="join-seat"
                    value={seatSought}
                    onChange={(e) => setSeatSought(e.target.value as SeatLevel)}
                    className="w-full h-11 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-sm"
                  >
                    <option value="mca">MCA</option>
                    <option value="mp">Member of Parliament (MP)</option>
                    <option value="woman_rep">Woman Representative</option>
                    <option value="senator">Senator</option>
                    <option value="governor">Governor</option>
                    <option value="president">President</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="join-party-exit" className="text-xs font-semibold">
                    Date Left Any Political Party
                  </label>
                  <input
                    id="join-party-exit"
                    type="date"
                    value={partyLeftOn}
                    onChange={(e) => setPartyLeftOn(e.target.value)}
                    className="w-full h-11 px-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] text-sm font-mono-tabular"
                  />
                </div>
              </div>
            )}

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="min-h-[44px] px-5 rounded-xl border border-[var(--color-border)] text-sm font-semibold cursor-pointer"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => setStep(4)}
                className="flex-1 min-h-[44px] rounded-xl bg-[var(--green-600)] text-[var(--on-green)] text-sm font-semibold cursor-pointer"
              >
                Continue to Consents
              </button>
            </div>
          </div>
        )}

        {step === 4 && (
          <form onSubmit={handleComplete} className="space-y-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[var(--green-600)]" />
              <h2 className="font-display text-lg font-bold">Granular Data & Privacy Consents</h2>
            </div>

            <div className="space-y-3 text-xs">
              <label className="flex items-start gap-3 p-3 rounded-xl border border-[var(--color-border)] cursor-pointer">
                <input
                  type="checkbox"
                  checked={consentData}
                  onChange={(e) => setConsentData(e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-[var(--green-600)]"
                />
                <span>
                  <strong>1. Data Processing (Required):</strong> Process my profile and ward link under the Kenya Data Protection Act.
                </span>
              </label>

              <label className="flex items-start gap-3 p-3 rounded-xl border border-[var(--color-border)] cursor-pointer">
                <input
                  type="checkbox"
                  checked={consentComms}
                  onChange={(e) => setConsentComms(e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-[var(--green-600)]"
                />
                <span>
                  <strong>2. Civic Communications (Optional):</strong> Receive statutory deadline and ward town hall reminders via SMS/WhatsApp.
                </span>
              </label>

              <label className="flex items-start gap-3 p-3 rounded-xl border border-[var(--color-border)] cursor-pointer">
                <input
                  type="checkbox"
                  checked={consentPublic}
                  onChange={(e) => setConsentPublic(e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-[var(--green-600)]"
                />
                <span>
                  <strong>3. Public Directory Listing (Opt-in, Off by Default):</strong> Display my verified independent profile in the national directory.
                </span>
              </label>
            </div>

            {error && <p className="text-xs font-semibold text-[var(--red-600)]">{error}</p>}

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStep(3)}
                className="min-h-[44px] px-5 rounded-xl border border-[var(--color-border)] text-sm font-semibold cursor-pointer"
              >
                Back
              </button>
              <button
                type="submit"
                className="flex-1 min-h-[46px] rounded-xl bg-[var(--green-600)] hover:bg-[var(--green-700)] text-[var(--on-green)] text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <UserPlus className="w-4 h-4" />
                <span>Complete Registration & Open Portal</span>
              </button>
            </div>
          </form>
        )}
      </div>

      <p className="text-center text-xs text-[var(--color-muted)] flex items-center justify-center gap-1.5">
        <CheckCircle2 className="w-3.5 h-3.5 text-[var(--green-600)]" />
        <span>Consents can be reviewed or withdrawn anytime inside your Member Portal.</span>
      </p>
    </div>
  );
}
