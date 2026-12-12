import type { Language } from './types';

export const UI_COPY = {
  brand: {
    en: 'The Independents',
    sw: 'Wahuru',
  },
  tagline: {
    en: 'Together for a Stronger, Fairer Kenya',
    sw: 'Pamoja kwa Kenya Imara na ya Haki',
  },
  motto: {
    en: 'People · Participation · Progress',
    sw: 'Watu · Ushiriki · Maendeleo',
  },
  nav: {
    home: { en: 'Home', sw: 'Nyumbani' },
    charter: { en: 'Charter', sw: 'Mkataba' },
    orip: { en: 'ORIP', sw: 'ORIP' },
    igov: { en: 'i-Government', sw: 'i-Serikali' },
    igovShort: { en: 'i-Gov', sw: 'i-Serikali' },
    aspirants: { en: 'Aspirants', sw: 'Wagombea' },
    portal: { en: 'Portal', sw: 'Jukwaa' },
    join: { en: 'Join / Login', sw: 'Jiunge' },
    admin: { en: 'Admin', sw: 'Usimamizi' },
  },
  hero: {
    title: {
      en: 'Together for a Stronger, Fairer Kenya',
      sw: 'Pamoja kwa Kenya Imara na ya Haki',
    },
    subtitle: {
      en: 'Empowering citizens, supporting independent leaders, and building a more accountable democracy across all 47 counties.',
      sw: 'Kuwawezesha wananchi, kuunga mkono viongozi huru, na kujenga demokrasia yenye uwajibikaji katika kaunti zote 47.',
    },
    ctaPrimary: { en: 'Join the Movement', sw: 'Jiunge na Vuguvugu' },
    ctaSecondary: { en: 'Explore the Charter', sw: 'Soma Mkataba' },
  },
  quickCards: {
    joinTitle: { en: 'Join as a Member', sw: 'Jiunge kama Mwanachama' },
    joinDesc: {
      en: 'Verify your ward and access civic spaces.',
      sw: 'Thibitisha kata yako na ushiriki mijadala.',
    },
    charterTitle: { en: 'Explore the Charter', sw: 'Chunguza Mkataba' },
    charterDesc: {
      en: 'Read the 10 articles, Schedules A–C, and sign for 2027.',
      sw: 'Soma vifungu 10, Jedwali A–C na utie sahihi.',
    },
    aspirantsTitle: { en: 'Meet Our Aspirants', sw: 'Kutana na Wagombea' },
    aspirantsDesc: {
      en: 'Compare manifestos, budgets, and verified records.',
      sw: 'Linganisha ilani, bajeti, na rekodi zilizothibitishwa.',
    },
    igovTitle: { en: 'Engage in Civic Spaces', sw: 'Shiriki katika i-Serikali' },
    igovDesc: {
      en: 'Vote on policy clauses, petitions, and ward forums.',
      sw: 'Piga kura kwa sera, maombi, na mabaraza ya kata.',
    },
  },
  disclaimers: {
    orip: {
      en: 'ORIP is a voluntary civil-society register of independent leaders and is not a government office.',
      sw: 'ORIP ni daftari la hiari la kiraia la viongozi huru na si ofisi ya serikali.',
    },
    igov: {
      en: 'i-Government is an independent citizen participation platform and is not an official government service.',
      sw: 'i-Serikali ni jukwaa huru la ushiriki wa wananchi na si huduma rasmi ya serikali.',
    },
  },
  common: {
    verifiedIndependent: { en: 'Verified Independent', sw: 'Mhuru Aliyethibitishwa' },
    verifiedCitizen: { en: 'Verified Citizen', sw: 'Mwananchi Aliyethibitishwa' },
    viewProfile: { en: 'View Profile', sw: 'Tazama Wasifu' },
    apply: { en: 'Apply Filters', sw: 'Tumia Vichujio' },
    reset: { en: 'Reset', sw: 'Weka Upya' },
    save: { en: 'Save', sw: 'Hifadhi' },
    submit: { en: 'Submit', sw: 'Wasilisha' },
    cancel: { en: 'Cancel', sw: 'Ghairi' },
    dataSaver: { en: 'Data Saver', sw: 'Hifadhi Data' },
  },
} as const;

export function t(obj: { en: string; sw: string }, lang: Language): string {
  return obj[lang] || obj.en;
}
