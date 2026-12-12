import { GoogleGenAI } from '@google/genai';
import { NextRequest, NextResponse } from 'next/server';

interface KatibaAnswer {
  answer: string;
  citations: string[];
  mode: 'gemini' | 'curated_retrieval';
}

const CURATED_KB: Array<{ keywords: string[]; answer: string; citations: string[] }> = [
  {
    keywords: ['85', 'independent', 'party', 'resign', '90', 'months', 'cooling'],
    answer:
      'Under Article 85 of the Constitution of Kenya (2010) and Sections 22 & 32 of the Elections Act, a person is eligible to stand as an independent candidate if they are not a member of a registered political party and have not been a member for at least three months (90 days) immediately before the date of the election, and satisfy the educational, moral, and ethical requirements prescribed by the Constitution and Act.',
    citations: ['Constitution of Kenya Art. 85', 'Elections Act s. 22 & s. 32'],
  },
  {
    keywords: ['signature', 'supporter', '1000', '500', '2000', '48000', 'mp', 'mca', 'governor'],
    answer:
      'Independent nomination support thresholds depend on the elective seat: President requires at least 2,000 registered voters from each of a majority of counties (24+ counties); Senator & Woman Representative require 2,000 registered voters in the county; Member of National Assembly (MP) requires 1,000 registered voters in the constituency; Governor & MCA require 500 registered voters in the county or ward respectively (subject to verification of current IEBC Gazette notices).',
    citations: ['Constitution Art. 137(1)(d)', 'Elections Act s. 24 & s. 25', 'Elections (General) Regulations'],
  },
  {
    keywords: ['finance', 'bank', 'account', 'february', '10', 'money', 'donor', 'campaign'],
    answer:
      'Under the Election Campaign Financing framework, candidates must establish a dedicated campaign financing bank account and lodge account details with the IEBC within the statutory timeline (indicatively on or before 10 February 2027 — verify current Gazette notice). All cash and in-kind contributions must be recorded in a verifiable ledger, and contributions from foreign entities or state corporations are prohibited.',
    citations: ['Election Campaign Financing Act', 'ORIP Rules Engine v1'],
  },
  {
    keywords: ['fourth schedule', 'county', 'governor', 'mca', 'mp', 'mandate', 'function'],
    answer:
      'The Fourth Schedule of the Constitution divides functions cleanly: County Governments (Governor & County Assembly/MCAs) handle county health facilities, county roads, water & sanitation services, pre-primary education, trade licensing, and local markets. The National Government (Parliament & Executive) handles national defence, trunk roads, secondary/university education policy, and national security.',
    citations: ['Constitution of Kenya Fourth Schedule Parts 1 & 2', 'County Governments Act'],
  },
];

function curatedLookup(question: string): KatibaAnswer {
  const lower = question.toLowerCase();
  const matched = CURATED_KB.find((item) => item.keywords.some((kw) => lower.includes(kw)));
  if (matched) {
    return {
      answer: matched.answer,
      citations: matched.citations,
      mode: 'curated_retrieval',
    };
  }
  return {
    answer:
      'Ask the Katiba answers questions strictly from verified Kenyan constitutional and electoral sources. For bespoke legal questions outside Articles 85, 96, 137, Fourth Schedule, or IEBC timelines, please consult the ORIP Requirements Explorer or book a free monthly civic legal clinic in your county.',
    citations: ['Constitution of Kenya (2010)', 'ORIP Legal Guidance Clinic'],
    mode: 'curated_retrieval',
  };
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const question = typeof body?.question === 'string' ? body.question.trim() : '';
    const lang = body?.lang === 'sw' ? 'sw' : 'en';

    if (!question || question.length < 3) {
      return NextResponse.json(
        { error: 'Please enter a civic or constitutional question (at least 3 characters).' },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      return NextResponse.json(curatedLookup(question));
    }

    const ai = new GoogleGenAI({ apiKey });
    const systemPrompt =
      lang === 'sw'
        ? 'Wewe ni "Ask the Katiba", msaidizi wa kiraia wa jukwaa la Wahuru (The Independents) nchini Kenya. Jibu kwa Kiswahili fasaha au Kiingereza kulingana na Katiba ya Kenya (2010), Sheria ya Uchaguzi, na Sheria ya Ufadhili wa Kampeni. Toa nukuu za vifungu vya sheria. Usitoe ushauri wa kichama. Onyesha tarehe au viwango vinavyohitaji uthibitisho wa IEBC.'
        : 'You are "Ask the Katiba", a non-partisan Kenyan civic assistant for The Independents platform. Answer concisely using the Constitution of Kenya (2010), Elections Act, and Election Campaign Financing framework. Always cite specific Articles or Sections. If a statutory date or fee needs IEBC confirmation, note [VERIFY]. Keep responses under 140 words.';

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `${systemPrompt}\n\nQuestion: ${question}`,
    });

    const text = response.text?.trim();
    if (!text) {
      return NextResponse.json(curatedLookup(question));
    }

    return NextResponse.json({
      answer: text,
      citations: ['Constitution of Kenya (2010)', 'IEBC Regulatory Framework'],
      mode: 'gemini',
    } satisfies KatibaAnswer);
  } catch {
    return NextResponse.json(curatedLookup('constitution article 85'));
  }
}
