import type { CharterArticle } from './types';

export const CHARTER_PDF_URL = '/assets/aistudio/The_Independents_Charter_2601d3f1.pdf';
export const CHARTER_TITLE = 'The Independents Charter 2027';
export const CHARTER_TAGLINE = 'Free to serve. United to deliver.';
export const CHARTER_CONVENOR = 'Convened by the Independent Candidates Caucus';
export const CHARTER_SUBTITLE =
  'A covenant between Independent candidates, and between Independent candidates and the people of Kenya, for the General Election of 10 August 2027 and the term that follows.';

export const CHARTER_PREAMBLE = {
  opening:
    'We, the undersigned Independent candidates, standing for election to the offices of Member of County Assembly, Member of the National Assembly, Senator, Woman Representative, Governor and President of the Republic of Kenya,',
  clauses: [
    {
      lead: 'RECALLING',
      text: 'that Article 1 of the Constitution places all sovereign power in the people, and that Article 38 and Article 85 guarantee every citizen the right to seek elective office as an Independent candidate, free of party membership;',
    },
    {
      lead: 'BELIEVING',
      text: 'that a country is made stronger when ordinary citizens of integrity can stand for office on the strength of their character, their record and their ideas, and not on the strength of a party ticket, a tycoon’s money or a political dynasty;',
    },
    {
      lead: 'ACKNOWLEDGING',
      text: 'that the Independent road is a hard one: we gather signatures by hand, we fund our own campaigns, we are often outspent, outshouted and overlooked, and we are too often treated as spoilers instead of as servants of the people;',
    },
    {
      lead: 'CONVINCED',
      text: 'that we are stronger standing together than standing alone, and that independence from parties does not mean isolation from each other;',
    },
    {
      lead: 'DETERMINED',
      text: 'to show Kenya that Independent leadership is not a protest, a fallback or a gamble. It is a serious, honest and exciting way to govern;',
    },
    {
      lead: 'ORGANISING',
      text: 'ourselves as the Independent Candidates Caucus, and meeting in Conventions of candidates at the ward, constituency, county and national levels, so that every Independent candidate, whatever the seat, has a home, a voice and a helping hand;',
    },
  ],
  closing:
    'DO HEREBY make this Charter, and bind ourselves to it, before one another and before the people of Kenya.',
} as const;

export const CHARTER_WHY_CHOOSE = [
  {
    num: 1,
    title: 'A vote for an Independent is a vote for a person you can find.',
    text: 'An Independent answers to the people who elected them, not to a party headquarters, a party leader or a party whip. When we are in office, you will know whom to ask, whom to thank and whom to hold to account.',
  },
  {
    num: 2,
    title: 'Independents are free to vote their conscience.',
    text: 'No Independent will be told how to vote on a budget, a bill or a nomination by anyone except the Constitution, the law, their own conscience and the people they represent.',
  },
  {
    num: 3,
    title: 'Independence opens politics to everyone.',
    text: 'The teacher, the boda boda operator, the nurse, the farmer, the engineer, the youth organiser, the mama mboga and the retired civil servant should all see a place for themselves on the ballot. This Charter exists to make that place easier to find and easier to hold.',
  },
  {
    num: 4,
    title: 'Independents can work with anyone, for anything good.',
    text: 'Because we belong to no party, we can partner with any colleague on any good idea, and we can say no to any bad one regardless of who proposed it.',
  },
  {
    num: 5,
    title: 'Together, Independents can change how politics is done.',
    text: 'One Independent can be silenced. A community of Independents who share a code of conduct, share lessons, defend each other and publish their promises can set a new standard that every other candidate is forced to meet.',
  },
] as const;

export const CHARTER_2027_ARTICLES: CharterArticle[] = [
  {
    position: 1,
    code: 'ART-01',
    title: {
      en: 'Article 1: Our Independence',
      sw: 'Kifungu cha 1: Uhuru Wetu',
    },
    body: {
      en: 'Every signatory stands as a genuine Independent free from political-party capture, proxies, or whips, while remaining free to form issue-based caucuses after the election.',
      sw: 'Kila mtia sahihi anasimama kama mgombea huru wa kweli asiye na shinikizo la chama cha kisiasa au mawakala wake.',
    },
    sections: [
      {
        code: '1.1',
        heading: 'Genuine independence.',
        text: 'Each signatory declares that they are a genuine Independent candidate who has complied, or will comply, with every legal requirement to stand as an Independent, including ceasing membership of any political party within the period required by law.',
      },
      {
        code: '1.2',
        heading: 'No capture.',
        text: 'Each signatory commits not to accept instructions, funding, favours or positions from any political party, coalition or political figure in exchange for withdrawing, switching sides, going silent or voting a particular way.',
      },
      {
        code: '1.3',
        heading: 'No disguised party.',
        text: 'No signatory will stand as a proxy, “project” or stalking horse for a political party or for a rival candidate. The Independent label is a promise to the voter and will not be used as a disguise.',
      },
      {
        code: '1.4',
        heading: 'Charter is not a party.',
        text: 'This Charter, the Independent Candidates Caucus and its Conventions together form a code of conduct and a network of mutual support. None of them is a political party. They have no whip, no manifesto that binds any member’s votes and no authority to direct how any signatory votes in a legislative body or in a county assembly. Each signatory remains free, and is expected, to decide on the merits.',
      },
      {
        code: '1.5',
        heading: 'Freedom of association preserved.',
        text: 'After the election, signatories remain free to form issue-based caucuses with one another and with any elected leader, provided they remain true to Article 1.2.',
      },
    ],
    commitments: [
      {
        code: '1.1',
        text: {
          en: 'Stand genuinely independent of any political party, proxy, or whip.',
          sw: 'Simama kwa uhuru wa kweli bila shinikizo la chama chochote.',
        },
        appliesTo: ['aspirant', 'leader'],
      },
    ],
  },
  {
    position: 2,
    code: 'ART-02',
    title: {
      en: 'Article 2: Collaboration, Not Competition for Its Own Sake',
      sw: 'Kifungu cha 2: Ushirikiano, Si Ushindani Usio na Maana',
    },
    body: {
      en: 'Signatories share knowledge freely, maintain a volunteer skills bank, form regional and issue clusters, and uphold fair play when contesting the same seat.',
      sw: 'Watia sahihi wanashirikiana maarifa, ujuzi wa kujitolea, na kuheshimu ushindani wa haki wanapogombea kiti kimoja.',
    },
    sections: [
      {
        code: '2.1',
        heading: 'Share what we learn.',
        text: 'Signatories will share, freely and early, what they know: how to gather and verify supporter signatures, how to register symbols, how to recruit and train agents, how to run a low-cost campaign, how to keep clean accounts, how to respond to intimidation, and how to read the election timetable.',
      },
      {
        code: '2.2',
        heading: 'A common platform for common work.',
        text: 'Signatories will participate in joint events that give Independents greater visibility than any one of us could achieve alone, including the Ward, Constituency, County and National Conventions, joint town halls, joint media briefings and a shared online directory of Charter signatories.',
      },
      {
        code: '2.3',
        heading: 'Skills exchange.',
        text: 'Signatories will maintain a volunteer skills bank (lawyers, accountants, designers, translators, data and social media specialists, drivers, trainers) so that no signatory is left without help for lack of money.',
      },
      {
        code: '2.4',
        heading: 'Regional and issue clusters.',
        text: 'Signatories in neighbouring seats will form clusters to coordinate on shared concerns such as roads, water, markets, security, climate, jobs and health, so that voters in a region hear a consistent message of service from Independents.',
      },
      {
        code: '2.5',
        heading: 'Fair play when we contest the same seat.',
        text: 'Where two or more signatories contest the same seat, they will:',
        bullets: [
          'compete on ideas, records and plans, never on insults, rumours or personal attacks;',
          'refuse to spread falsehoods about one another;',
          'take part in at least one joint public debate or forum where the seat allows it;',
          'congratulate the winner publicly, and the winner will publicly thank the others for taking part in a clean contest;',
          'on request of the candidates concerned, take part in a voluntary consultation facilitated by the relevant Convention to explore whether consolidation behind a single Independent candidate would serve the voters better. Any such decision is made freely by the candidates themselves, and no signatory will ever be pressured, bribed or threatened to step down.',
        ],
      },
    ],
    commitments: [
      {
        code: '2.5',
        text: {
          en: 'Compete on ideas, records and plans, never on insults, rumours or personal attacks.',
          sw: 'Shindana kwa hoja, rekodi na mipango, si matusi au uvumi.',
        },
        appliesTo: ['aspirant', 'leader'],
      },
    ],
  },
  {
    position: 3,
    code: 'ART-03',
    title: {
      en: 'Article 3: Protecting Each Other’s Independence',
      sw: 'Kifungu cha 3: Kulinda Uhuru wa Kila Mmoja',
    },
    body: {
      en: 'Signatories protect one another through early warning, collective response, an Independents Legal Support Panel, safety protocols, and respect for withdrawal.',
      sw: 'Watia sahihi wanalindana dhidi ya vitisho na hongo kupitia taarifa za mapema, msaada wa kisheria na itifaki za usalama.',
    },
    sections: [
      {
        code: '3.1',
        heading: 'Early warning.',
        text: 'A signatory who is approached, pressured, bribed, threatened or offered inducements to abandon their independence, withdraw their candidacy or defect will, if they feel safe to do so, inform their Convention’s convenor or the Caucus Executive. The Caucus will keep that information confidential unless the signatory consents to its release.',
      },
      {
        code: '3.2',
        heading: 'Collective response.',
        text: 'The Caucus will respond to credible reports of intimidation or inducement by: documenting the incident; alerting the Independent Electoral and Boundaries Commission, the National Police Service, the Kenya National Commission on Human Rights, the National Cohesion and Integration Commission, the Ethics and Anti-Corruption Commission or the courts, as relevant; informing the media and civil society where the signatory agrees; and mobilising legal and security support.',
      },
      {
        code: '3.3',
        heading: 'Legal defence.',
        text: 'The Caucus will establish an Independents Legal Support Panel of advocates willing to help signatories with nomination disputes, wrongful disqualification, harassment and unlawful interference, as far as resources allow. Signatories will be told frankly what the Panel can and cannot do.',
      },
      {
        code: '3.4',
        heading: 'Safety of signatories.',
        text: 'Signatories will adopt a basic safety protocol covering safe movement, rally security, digital security, incident logging and emergency contacts. Women, youth and persons with disabilities who stand as Independents may face particular risks, and the protocol will address them directly.',
      },
      {
        code: '3.5',
        heading: 'Respect for the choice to withdraw.',
        text: 'A signatory who withdraws from the race for personal, health, safety or strategic reasons will be treated with respect and will not be attacked or shamed by other signatories.',
      },
      {
        code: '3.6',
        heading: 'Honest conduct protects independence.',
        text: 'Each signatory will keep their own conduct clean. A scandal around one Independent damages the reputation of all, and therefore each of us is a guardian of the shared name.',
      },
    ],
    commitments: [
      {
        code: '3.1',
        text: {
          en: 'Report intimidation or inducement safely and uphold honest conduct to protect the shared name.',
          sw: 'Ripoti vitisho au hongo na udumishe maadili mema.',
        },
        appliesTo: ['aspirant', 'leader', 'citizen'],
      },
    ],
  },
  {
    position: 4,
    code: 'ART-04',
    title: {
      en: 'Article 4: Supporting Fellow Independent Candidates',
      sw: 'Kifungu cha 4: Kuunga Mkono Wagombea Huru Wenzetu',
    },
    body: {
      en: 'Mutual endorsement, joint values tickets, lawful resource sharing, mentorship, and active inclusion of women, youth, PWDs, and marginalised communities.',
      sw: 'Kuungana mkono, kushiriki rasilimali kwa mujibu wa sheria, ushauri na ushirikishwaji wa wanawake, vijana na watu wenye ulemavu.',
    },
    sections: [
      {
        code: '4.1',
        heading: 'Mutual endorsement where appropriate.',
        text: 'Signatories will, where they are not themselves contesting the same seat, be free to endorse and campaign alongside neighbouring signatories, so that voters can see that the Independents in a county are a team of honest, hardworking individuals.',
      },
      {
        code: '4.2',
        heading: 'A joint Independents’ ticket of values.',
        text: 'Signatories in a county or region may campaign together under an agreed set of shared values and local priorities, while keeping their own symbol, their own name, their own manifesto and their own accounts.',
      },
      {
        code: '4.3',
        heading: 'Resource sharing.',
        text: 'Signatories will share, where possible and lawful, venues, public address systems, vehicles, printing, training, polling-agent networks and volunteers. All sharing will be recorded and declared in line with campaign finance law.',
      },
      {
        code: '4.4',
        heading: 'Open door for aspirants.',
        text: 'Experienced signatories will mentor first-time candidates, especially women, youth, persons with disabilities, and candidates from marginalised communities and regions.',
      },
      {
        code: '4.5',
        heading: 'A warm welcome for newcomers.',
        text: 'Any person who is qualified to stand as an Independent and who is willing to sign this Charter will be welcomed and orientated by the Caucus and the local Convention.',
      },
      {
        code: '4.6',
        heading: 'Gender, youth and inclusion.',
        text: 'Signatories commit to actively recruit, support and promote women, young people, persons with disabilities and members of marginalised and minority communities as candidates, campaign managers, agents and leaders within the Independents’ community, in the spirit of Articles 27 and 81 of the Constitution.',
      },
    ],
    commitments: [
      {
        code: '4.3',
        text: {
          en: 'Share resources lawfully and declare all shared value under campaign finance law.',
          sw: 'Shiriki rasilimali kisheria na utangaze thamani yake.',
        },
        appliesTo: ['aspirant', 'leader'],
      },
    ],
  },
  {
    position: 5,
    code: 'ART-05',
    title: {
      en: 'Article 5: Lobbying for the Rights of Independent Candidates',
      sw: 'Kifungu cha 5: Kutetea Haki za Wagombea Huru',
    },
    body: {
      en: 'Speak with one voice through the Caucus using evidence-based, lawful, and peaceful advocacy for the Independents’ Rights Agenda in Schedule B.',
      sw: 'Zungumza kwa sauti moja kupitia Caucus kwa njia ya amani, sheria na ushahidi kutetea ajenda ya haki za wagombea huru.',
    },
    sections: [
      {
        code: '5.1',
        heading: 'One voice.',
        text: 'Signatories will speak with one voice, through the Caucus, to the Independent Electoral and Boundaries Commission, Parliament, the Registrar of Political Parties, the Judiciary, the Office of the Attorney-General, the Controller of Budget and development partners, on matters affecting Independent candidates.',
      },
      {
        code: '5.2',
        heading: 'The Independents’ Rights Agenda.',
        text: 'Signatories will advocate for a fair playing field, and in particular for the issues listed in Schedule B, which include fair nomination requirements, simplified signature verification, access to the media, access to debates, protection from harassment, and the rules governing campaign funding.',
      },
      {
        code: '5.3',
        heading: 'Evidence-based advocacy.',
        text: 'The Caucus will gather evidence from signatories about the real obstacles faced by Independents, including rejected signatures, delayed clearances, denied airtime, denied venues, blocked rallies and unequal treatment, and will present this evidence to the relevant institutions in clear, respectful and documented submissions.',
      },
      {
        code: '5.4',
        heading: 'Lawful and peaceful means.',
        text: 'Advocacy will be conducted through lawful, peaceful and constructive means: submissions, memoranda, public participation, litigation where necessary, public campaigns and cooperation with civil society.',
      },
      {
        code: '5.5',
        heading: 'After the election.',
        text: 'Independents who are elected will continue to champion the rights of Independent candidates and elected Independents in their legislative and oversight roles, including fair treatment in committee membership, parliamentary and assembly resources, and speaking time.',
      },
    ],
    commitments: [
      {
        code: '5.3',
        text: {
          en: 'Document real obstacles faced by Independents and pursue lawful, peaceful advocacy.',
          sw: 'Rekodi vikwazo na utetee haki kwa amani na sheria.',
        },
        appliesTo: ['aspirant', 'leader', 'organisation'],
      },
    ],
  },
  {
    position: 6,
    code: 'ART-06',
    title: {
      en: 'Article 6: Our Covenant with the Public',
      sw: 'Kifungu cha 6: Agano Letu na Wananchi',
    },
    body: {
      en: 'A promise to every Kenyan voter—summarised in Schedule A—covering clean campaigns, published manifestos, open books, declared interests, quarterly barazas, and Chapter Six integrity.',
      sw: 'Ahadi kwa kila mpiga kura wa Kenya kuhusu kampeni safi, ilani za wazi, fedha za uwazi, mikutano ya kila robo mwaka na maadili ya Sura ya Sita.',
    },
    sections: [
      {
        code: '6.1',
        heading: 'Clean campaigns.',
        text: 'We will not buy votes, offer handouts for votes, accept money for votes, use hate speech, incite violence, spread disinformation or intimidate voters or rivals. We will respect the Electoral Code of Conduct.',
      },
      {
        code: '6.2',
        heading: 'Publish our promises.',
        text: 'Each signatory will publish a short, plain-language, dated manifesto written in English and Kiswahili, and, where possible, in the main languages of their area. Every specific promise will be recorded on the signatory’s Promise Register (see Schedule C) with a measurable target and a realistic timeline.',
      },
      {
        code: '6.3',
        heading: 'Promise only what we can deliver.',
        text: 'We will not promise what the office we seek has no power to do. We will explain what our office can and cannot do, and what we will do to influence what lies outside our powers.',
      },
      {
        code: '6.4',
        heading: 'Open books.',
        text: 'Each signatory will publish a summary of the sources and amounts of campaign funding received and spent, in line with the law, and will refuse funds of unclear or unlawful origin.',
      },
      {
        code: '6.5',
        heading: 'Declare interests.',
        text: 'Each signatory will publicly declare their business, financial and family interests that could conflict with public duty, and will update the declaration if circumstances change.',
      },
      {
        code: '6.6',
        heading: 'Meet the people.',
        text: 'Each signatory who is elected will hold regular public barazas or town halls, at least once every quarter in a place and at a time that is accessible to ordinary people, and will report back on their work.',
      },
      {
        code: '6.7',
        heading: 'Be easy to reach.',
        text: 'Each signatory will publish a working contact channel and will aim to acknowledge messages from constituents promptly and respond substantively.',
      },
      {
        code: '6.8',
        heading: 'Serve all.',
        text: 'Elected signatories will serve every person in their area, including those who did not vote for them, regardless of ethnicity, religion, gender, age, ability, class, party affiliation or place of origin.',
      },
      {
        code: '6.9',
        heading: 'Value for public money.',
        text: 'Elected signatories will use public funds, including the Constituency Development Fund and other public resources under their control, transparently and in the public interest, and will support open publication of project lists, budgets and procurement.',
      },
      {
        code: '6.10',
        heading: 'Integrity in office.',
        text: 'Elected signatories will uphold Chapter Six of the Constitution on leadership and integrity, will not abuse their office for private gain, and will support lifestyle audits and lawful investigations where there are credible concerns.',
      },
    ],
    commitments: [
      {
        code: '6.2',
        text: {
          en: 'Publish a bilingual manifesto and maintain a Promise Register (Schedule C) mapped to office powers.',
          sw: 'Chapisha ilani ya lugha mbili na Daftari la Ahadi (Jedwali C).',
        },
        appliesTo: ['aspirant', 'leader'],
      },
    ],
  },
  {
    position: 7,
    code: 'ART-07',
    title: {
      en: 'Article 7: Accountability to One Another After the Election',
      sw: 'Kifungu cha 7: Uwajibikaji Baada ya Uchaguzi',
    },
    body: {
      en: 'The measure of this Charter is what we do after 10 August 2027—through the annual Independents’ Scorecard, Peer Accountability Forums, fair process, and graduated responses.',
      sw: 'Kipimo cha Mkataba huu ni matendo yetu baada ya Agosti 10, 2027 kupitia kadi ya alama na mikutano ya uwajibikaji.',
    },
    sections: [
      {
        code: '7.1',
        heading: 'The Independents’ Scorecard.',
        text: 'Within 100 days of assuming office, each elected signatory will publish a progress statement on their Promise Register. Thereafter, they will publish a public update at least every six months. The Caucus will compile these into an annual Independents’ Scorecard that rates each signatory in a clear, fair and published way against their own promises and against this Charter.',
      },
      {
        code: '7.2',
        heading: 'Peer accountability.',
        text: 'Elected signatories will meet at least twice a year through their Conventions at every level, in a Peer Accountability Forum where each signatory reports on their work, answers questions from colleagues and from the public, and receives constructive feedback.',
      },
      {
        code: '7.3',
        heading: 'Public accountability.',
        text: 'Signatories will invite citizens, civil society organisations, faith groups, youth groups and the media to attend the forums, ask questions and give feedback. Reports and scorecards will be published openly.',
      },
      {
        code: '7.4',
        heading: 'What counts as a breach.',
        text: 'A signatory may be found in breach of the Charter if they:',
        bullets: [
          'abandon their independence in a way that breaches Article 1, including accepting inducements or entering arrangements for the purpose of abandoning independence;',
          'commit serious electoral offences or violence, or incite them;',
          'are credibly found, after due process, to have engaged in corruption or abuse of office;',
          'repeatedly and without good reason fail to publish updates or to hold public meetings as promised;',
          'act in bad faith to harm other signatories or the Charter;',
          'knowingly make false statements in their Promise Register or financial disclosures.',
        ],
      },
      {
        code: '7.5',
        heading: 'Fair process.',
        text: 'No signatory will be sanctioned without notice, a clear statement of the concern, a reasonable chance to respond in writing and in person, and a decision with reasons given by the Integrity Panel (see Article 8). The presumption of innocence will be respected where there are criminal or court proceedings, and the Panel will not substitute itself for a court of law.',
      },
      {
        code: '7.6',
        heading: 'Graduated responses.',
        text: 'Where a breach is found, the Integrity Panel may: request a corrective action plan; issue a private warning; issue a public statement of concern; suspend the signatory from Charter activities and benefits; or, as a last resort, publicly remove the signatory from the Charter register. Removal will not prevent the signatory from remaining an Independent. It means only that they no longer carry the Charter’s name.',
      },
      {
        code: '7.7',
        heading: 'Honest disagreement is not a breach.',
        text: 'Voting differently from a colleague, or differently from what a majority of signatories might prefer, is not a breach. The Charter protects the right of each signatory to dissent.',
      },
      {
        code: '7.8',
        heading: 'Voters are the final judges.',
        text: 'Nothing in this Charter limits the rights of voters, including their rights under Articles 104 and 38 of the Constitution and under the laws on recall. Signatories agree that the people have the final say on whether a signatory deserves to serve.',
      },
    ],
    commitments: [
      {
        code: '7.1',
        text: {
          en: 'Publish a 100-day progress statement and six-monthly Promise Register updates.',
          sw: 'Chapisha ripoti ya siku 100 na masasisho kila baada ya miezi sita.',
        },
        appliesTo: ['leader'],
      },
    ],
  },
  {
    position: 8,
    code: 'ART-08',
    title: {
      en: 'Article 8: How the Caucus Is Organised and Governed',
      sw: 'Kifungu cha 8: Muundo na Utawala wa Caucus',
    },
    body: {
      en: 'A network of equals organised through Ward, Constituency, County, and National Conventions, supported by a Caucus Executive, independent Integrity Panel, and lean Secretariat.',
      sw: 'Mtandao wa usawa kupitia Mikutano ya Kata, Jimbo, Kaunti na Kitaifa pamoja na Kamati ya Maadili.',
    },
    sections: [
      {
        code: '8.1',
        heading: 'The Independent Candidates Caucus.',
        text: 'All signatories together form the Independent Candidates Caucus, the convening body of this Charter. The Caucus convenes the Conventions, keeps the register of signatories, coordinates the work described in Articles 2 to 5, publishes the Independents’ Scorecard and speaks for signatories under Article 5. It is a network of equals: each signatory has one voice and one vote, whatever the office they seek or hold.',
      },
      {
        code: '8.2',
        heading: 'The Conventions.',
        text: 'The Caucus meets, decides and organises through Conventions of candidates at each level of contest:',
        bullets: [
          'Ward Convention: signatories contesting the County Assembly seat in a ward. Where a ward has few signatories, neighbouring wards in the same constituency may convene jointly.',
          'Constituency Convention: signatories contesting the National Assembly seat in a constituency, together with the convenors of the Ward Conventions in that constituency.',
          'County Convention: signatories contesting the offices of Governor, Senator and Woman Representative in a county, together with the convenors of the Constituency Conventions in that county.',
          'National Convention: signatories contesting the office of President, together with the convenors of all County Conventions.',
        ],
      },
      {
        code: '8.3',
        heading: 'What a Convention does.',
        text: 'Each Convention will:',
        bullets: [
          'elect a convenor and a deputy convenor, who are not of the same gender, to chair its meetings and represent it at the next level;',
          'welcome and orientate new signatories and match them with mentors (Article 4);',
          'agree fair-play arrangements for its area, and host joint debates and any voluntary consolidation consultations under Article 2.5;',
          'organise resource sharing, joint events and campaign clusters (Articles 2 and 4);',
          'receive reports of intimidation or inducement and pass them to the Caucus Executive (Article 3);',
          'hold the Peer Accountability Forums required by Article 7 once its members are elected.',
        ],
      },
      {
        code: '8.4',
        heading: 'How the Conventions relate.',
        text: 'Each Convention decides matters affecting its own area and level, and no higher Convention may override it on those matters. The National Convention is the highest decision-making body of the Caucus on matters that concern all signatories, including amendments to this Charter, and it meets at least once a year, in person or by electronic means.',
      },
      {
        code: '8.5',
        heading: 'The Caucus Executive.',
        text: 'The National Convention will elect a Caucus Executive of [number, suggested 9 to 15] members to coordinate the work of the Caucus between Conventions. The Executive will include at least one member from each level of contest, will reflect balance of region and youth, will have no more than two-thirds of its members of either gender, and will include representation of persons with disabilities.',
      },
      {
        code: '8.6',
        heading: 'The Integrity Panel.',
        text: 'An Integrity Panel of [number, suggested 5] persons of proven integrity will handle complaints under Article 7. At least [three] of its members will be respected persons who are not candidates or office-holders, such as retired judges, senior advocates, religious leaders or respected civil society figures, chosen by the National Convention.',
      },
      {
        code: '8.7',
        heading: 'The Secretariat.',
        text: 'The Caucus Executive may establish a lean Secretariat, supported by volunteers and, where lawfully obtained, by transparent funding, to carry out communications, coordination, research, training and administration.',
      },
      {
        code: '8.8',
        heading: 'Funding of the Caucus.',
        text: 'The Caucus will be funded by modest voluntary contributions from signatories and by lawful grants and donations that do not compromise independence. The Caucus Executive will publish an annual statement of the Caucus’s income and expenditure. The Caucus will not accept money from any political party.',
      },
      {
        code: '8.9',
        heading: 'Decision making.',
        text: 'The Conventions and the Caucus Executive will seek consensus. Where there is no consensus, decisions will be taken by a simple majority, except for amendments to this Charter and removal of a signatory, which require a two-thirds majority.',
      },
      {
        code: '8.10',
        heading: 'Amendment.',
        text: 'This Charter may be amended by a two-thirds majority of the National Convention. No amendment may weaken the commitments in Articles 1, 6 or 7 without the consent of the signatories bound by them.',
      },
      {
        code: '8.11',
        heading: 'Review.',
        text: 'The Caucus will review the Charter after the 2027 election and after each subsequent election cycle.',
      },
    ],
    commitments: [
      {
        code: '8.9',
        text: {
          en: 'Seek consensus; require a two-thirds majority for amendments or removal of a signatory.',
          sw: 'Tafuta mwafaka; theluthi mbili zinahitajika kubadilisha Mkataba.',
        },
        appliesTo: ['organisation', 'leader', 'aspirant'],
      },
    ],
  },
  {
    position: 9,
    code: 'ART-09',
    title: {
      en: 'Article 9: Compliance and Limits',
      sw: 'Kifungu cha 9: Uzingatiaji wa Sheria na Mipaka',
    },
    body: {
      en: 'The Constitution and law always prevail. Signatories remain free to withdraw by written notice and should tell the public why.',
      sw: 'Katiba na sheria za Kenya ndizo kuu. Watia sahihi wanaweza kujiondoa kwa maandishi.',
    },
    sections: [
      {
        code: '9.1',
        heading: 'The law comes first.',
        text: 'Nothing in this Charter permits or requires any signatory to break any law. Where this Charter and the Constitution or any law conflict, the Constitution and the law prevail. Each signatory remains personally responsible for their own compliance with the electoral, campaign finance, political parties and integrity laws.',
      },
      {
        code: '9.2',
        heading: 'Independence from the Charter.',
        text: 'Signing this Charter does not limit the right of any signatory to take positions different from other signatories, or to withdraw from the Charter at any time by written notice. A signatory who withdraws will tell the public why.',
      },
      {
        code: '9.3',
        heading: 'No guarantees.',
        text: 'The Caucus cannot promise victory, funding or protection from every harm. It promises solidarity, honest effort and mutual support.',
      },
      {
        code: '9.4',
        heading: 'Legal review.',
        text: 'Before the Charter is opened for signature, the Caucus Executive will obtain legal advice on its compatibility with the Constitution, the Elections Act, the Political Parties Act and the Election Campaign Financing Act, and will make any necessary adjustments.',
      },
    ],
    commitments: [
      {
        code: '9.1',
        text: {
          en: 'Comply strictly with the Constitution, Elections Act, and Campaign Financing laws.',
          sw: 'Zingatia Katiba, Sheria ya Uchaguzi na sheria za ufadhili wa kampeni.',
        },
        appliesTo: ['aspirant', 'leader', 'citizen', 'organisation'],
      },
    ],
  },
  {
    position: 10,
    code: 'ART-10',
    title: {
      en: 'Article 10: Taking Effect',
      sw: 'Kifungu cha 10: Kuanza Kutumika',
    },
    body: {
      en: 'The Charter takes effect for each signatory upon signing, remains open until nominations close (and to elected Independents thereafter), and maintains a public register with consent.',
      sw: 'Mkataba unaanza kutumika siku ya kutia sahihi na daftari la umma linatunzwa kwa idhini ya kila mtia sahihi.',
    },
    sections: [
      {
        code: '10.1',
        heading: 'Effective date.',
        text: 'This Charter takes effect for each signatory on the date they sign it.',
      },
      {
        code: '10.2',
        heading: 'Open for signature.',
        text: 'The Charter remains open for signature by qualified Independent candidates and aspirants until the close of nominations, and by elected Independents thereafter who wish to join.',
      },
      {
        code: '10.3',
        heading: 'Public register.',
        text: 'A public register of signatories will be maintained and published, with each signatory’s consent.',
      },
      {
        code: '10.4',
        heading: 'Pledge Card.',
        text: 'Each signatory will receive a copy of the Charter and a Charter Pledge Card to display at campaign events and offices, so that voters can recognise a signatory.',
      },
      {
        code: '10.5',
        heading: 'Joining the Caucus.',
        text: 'On signing, each signatory becomes a member of the Independent Candidates Caucus and of the Convention for the seat they contest.',
      },
    ],
    commitments: [
      {
        code: '10.3',
        text: {
          en: 'Maintain a public, consent-based register of Charter signatories and Pledge Cards.',
          sw: 'Tunza daftari la umma la watia sahihi kwa idhini yao.',
        },
        appliesTo: ['organisation', 'aspirant', 'leader'],
      },
    ],
  },
];

export const CHARTER_SCHEDULE_A = [
  'I belong to no party and take orders from no one. My loyalty is to you.',
  'I will not buy your vote, and I will not ask you to sell it.',
  'I will tell you what I will do, how, and by when. My promises will be written down and published.',
  'I will tell you where my campaign money comes from and where it goes.',
  'I will be easy to find. I will meet you in public at least every three months and answer your questions.',
  'I will serve everyone, whether or not you voted for me.',
  'I will use public money as if it were my own family’s, and I will publish how it is used.',
  'I will vote on the merits, guided by the Constitution, my conscience and your needs.',
  'I will work with other leaders who want to deliver for the people, and I will say no to anyone who wants to use me against you.',
  'I will be judged. Every six months I will publish a report on my promises. If I fail, you will hear it from me first, and you may hold me to account at the ballot.',
] as const;

export const CHARTER_SCHEDULE_B = [
  {
    num: 1,
    title: 'Reasonable and workable nomination requirements',
    text: 'Including simpler, digitally supported ways to submit and verify supporter signatures, and an end to requirements that create needless cost or risk of rejection on technicalities. Independent candidates have already petitioned the IEBC over the requirement to submit photocopies of supporters’ identity cards, and the Caucus will build on this evidence.',
  },
  {
    num: 2,
    title: 'Clear, early and published timelines',
    text: 'For Independent candidates, including timely feedback on rejected signatures so that errors can be corrected within the nomination period.',
  },
  {
    num: 3,
    title: 'Fair and timely clearance and registration of symbols and names',
    text: 'With written reasons for any rejection and a quick appeal route.',
  },
  {
    num: 4,
    title: 'Equal treatment in media coverage',
    text: 'Including fair access to broadcast and print media during the campaign period, and a standing request that public broadcasters and licensed media houses give Independents a reasonable share of airtime and space.',
  },
  {
    num: 5,
    title: 'Inclusion in debates and forums',
    text: 'Credible Independents should be eligible for candidate debates on objective, transparent and published criteria.',
  },
  {
    num: 6,
    title: 'Fair access to public facilities and venues',
    text: 'On the same terms as parties and other candidates, and protection from arbitrary denial of permission for lawful assembly.',
  },
  {
    num: 7,
    title: 'Protection from harassment, intimidation and violence',
    text: 'And prompt investigation and prosecution of those who commit it.',
  },
  {
    num: 8,
    title: 'Fair and transparent campaign financing rules',
    text: 'That do not disadvantage candidates who stand outside parties, and a public conversation about whether Independents, who carry their own costs, should have access to any public support extended to others, subject to the law.',
  },
  {
    num: 9,
    title: 'Equal treatment of elected Independents in legislatures',
    text: 'Including fair participation in committees, fair allocation of speaking time and equal access to House and Assembly resources.',
  },
  {
    num: 10,
    title: 'Protection against unfair disqualification',
    text: 'And the right to a timely, accessible dispute resolution process during the nomination and campaign periods.',
  },
  {
    num: 11,
    title: 'Voter information',
    text: 'Public voter education that explains the role of Independent candidates and shows them fairly on information materials and the ballot.',
  },
] as const;

export const CHARTER_SCHEDULE_C_STATUS_GUIDE = [
  { status: 'Done', meaning: 'The promise was delivered as stated.' },
  { status: 'In progress', meaning: 'Work is under way and on schedule.' },
  {
    status: 'Blocked',
    meaning: 'An outside factor prevents delivery, and the reason and plan to resolve it must be written in the Evidence column.',
  },
  { status: 'Not started', meaning: 'Must be explained.' },
] as const;
