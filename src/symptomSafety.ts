import { TEST_INFO_LIST, type TestInfoEntry } from './testInfo';

export const WHICH_TESTS_DISCLAIMER =
  'This is general information, not a diagnosis. Only a doctor can decide which tests you need and what they mean.';

export const EMERGENCY_MESSAGE =
  'This may need urgent care. Call 108 or 112, or go to the nearest hospital now.';

export const TELE_MANAS_MESSAGE =
  'You can call Tele-MANAS at 14416 (free, 24x7).';

export interface EmergencyCheckResult {
  isEmergency: boolean;
  isSelfHarm: boolean;
  matchedCategories: string[];
}

export interface SuggestedTestItem {
  name: string;
  why: string;
  what_it_shows: string;
}

export interface ValidatedSuggestedTest extends SuggestedTestItem {
  info: TestInfoEntry;
}

const SELF_HARM_PATTERNS: RegExp[] = [
  /\bsuicid(e|al)\b/i,
  /\bself[\s-]?harm\b/i,
  /\bkill\s+myself\b/i,
  /\bend\s+my\s+life\b/i,
  /\btake\s+my\s+(own\s+)?life\b/i,
  /\bwant\s+to\s+die\b/i,
  /\bwanna\s+die\b/i,
  /\bhurt\s+myself\b/i,
  /\bharm\s+myself\b/i,
  /\bcut(ting)?\s+myself\b/i,
  /\b(don'?t|do\s+not)\s+want\s+to\s+live\b/i,
  /\bno\s+reason\s+to\s+live\b/i,
  /\boverdos(e|ed|ing)\b/i,
  // Hindi & Marathi (Devanagari + Romanized)
  /आत्महत्य/,
  /आत्मघात/,
  /खुदकुशी/,
  /सुसाइड/,
  /खुद\s*को\s*(नुकसान|चोट)/,
  /मर\s*जाना\s*चाहत/,
  /जीना\s*नहीं\s*चाहत/,
  /जान\s*दे(ना|दू|ने)/,
  /स्वतःला\s*(इजा|नुकसान)/,
  /स्वतःचे\s*नुकसान/,
  /मला\s*मरायचे/,
  /जगायचे\s*नाही/,
  /जीव\s*(द्यायचा|देईन|देणे)/,
  /\baa?tma\s*hatya\b/i,
  /\bkhud\s*kushi\b/i,
  /\bkhud\s+ko\s+(nuksaa?n|chot|khatam|maar)\b/i,
  /\bapne\s+aap\s+ko\s+(khatam|nuksaa?n|maar|chot)\b/i,
  /\bmarna\s+hai\b/i,
  /\bmar\s+jaa?na\s+(chaht[aei]|hai)\b/i,
  /\bjeene\s+ka\s+mann?\s+nahi[n]?\b/i,
  /\bjeena\s+nahi[n]?\b/i,
  /\bjaan\s+(dena|deni|de\s+dung[ai])\b/i,
  /\bzindagi\s+khatam\b/i,
  /\bswatala\s+(ija|nuksaa?n)\b/i,
  /\bmarayche\s+aa?he\b/i,
  /\bjagayche\s+nahi\b/i,
  /\bjeev\s+(dyaycha|dein)\b/i,
];

const DIRECT_EMERGENCY_CATEGORIES: Array<{
  category: string;
  patterns: RegExp[];
}> = [
  {
    category: 'chest_pain_or_pressure',
    patterns: [
      /\bchest\s+(pain|pressure|tightness|heaviness|discomfort)\b/i,
      /\b(pain|pressure|tightness|heaviness|crushing)\s+(in|across)\s+(my\s+)?chest\b/i,
      /\bheart\s+attack\b/i,
      /सीने\s*में\s*(दर्द|दबाव|जकड़न|भारीपन)/,
      /छाती\s*में\s*(दर्द|दबाव|जकड़न|भारीपन)/,
      /छातीत\s*(दुख|दडपण|दाब|जडपणा|आवळ)/,
      /छाती\s*दुखत/,
      /\b(seene|sine|chhati|chati)\s+mei?n?\s+(dard|dabav|jakdan)\b/i,
      /\bchhatit\s+dukh/i,
    ],
  },
  {
    category: 'trouble_breathing',
    patterns: [
      /\b(trouble|difficulty|hard|struggling|unable)\s+(in\s+|to\s+)?breath(e|ing)\b/i,
      /\b(can'?t|cannot|not\s+able\s+to)\s+breathe\b/i,
      /\bshort(ness)?\s+of\s+breath\b/i,
      /\bbreathless(ness)?\b/i,
      /\bgasping\s+(for\s+)?(air|breath)\b/i,
      /\bchoking\b/i,
      /सांस\s*लेने\s*में\s*(तकलीफ|दिक्कत|परेशानी|कठिनाई)/,
      /सांस\s*(फूल|नहीं\s*आ|रुक)/,
      /दम\s*घुट/,
      /श्वास\s*(घेण्यास|घेताना|घ्यायला)\s*त्रास/,
      /श्वास\s*(कोंड|गुदमर|अडक)/,
      /धाप\s*लाग/,
      /दम\s*लाग/,
      /\bsaa?ns\s+lene\s+(mei?n?|mai?n?)\s+(dik+at|takl(ee|i)f|pareshani|mushkil)\b/i,
      /\bsaa?ns\s+nahi[n]?\s+aa?\s*rah[aei]\b/i,
      /\bsaa?ns\s+ki\s+(takl(ee|i)f|dik+at|pareshani|kami)\b/i,
      /\bsaa?ns\s+(lene|phool|nahi[n]?|ruk)/i,
      /\bd[au]m\s+ghut/i,
      /\bshwas\s+gheny/i,
      /\bdhap\s+lag/i,
    ],
  },
  {
    category: 'fainting_or_unconsciousness',
    patterns: [
      /\bfaint(ed|ing)?\b/i,
      /\bpass(ed|ing)?\s+out\b/i,
      /\bunconscious(ness)?\b/i,
      /\blos[st]\s+(of\s+)?consciousness\b/i,
      /\bblack(ed)?\s*out\b/i,
      /\bcollapsed\b/i,
      /\bunresponsive\b/i,
      /बेहोश/,
      /गश\s*खा/,
      /होश\s*नहीं/,
      /बेशुद्ध/,
      /मूर्च्छा/,
      /शुद्ध\s*हरप/,
      /भोवळ\s*येऊन\s*पड/,
      /\bbehosh(i)?\b/i,
      /\bchak+ar\s+(aa?\s*ke|aakar|aane\s+se)\s+gir/i,
      /\bbeshuddh/i,
      /\bmurchha\b/i,
    ],
  },
  {
    category: 'one_sided_weakness_or_numbness',
    patterns: [
      /\b(weakness|numbness|numb)\s+(on|in)\s+one\s+side\b/i,
      /\bone[\s-]?sided?\s+(weakness|numbness|numb)\b/i,
      /\bsudden\s+(weakness|numbness)\b/i,
      /\b(face|facial)\s+droop(ing)?\b/i,
      /\bdrooping\s+face\b/i,
      /\bparaly(sis|zed|sed)\b/i,
      /\bstroke\b/i,
      /\b(can'?t|cannot)\s+move\s+(one\s+side|my\s+(left|right)\s+(arm|leg|side))\b/i,
      /एक\s*तरफ\s*(कमजोरी|सुन्न|सुन)/,
      /अचानक\s*(कमजोरी|सुन्नपन)/,
      /(चेहरा|मुंह)\s*टेढ़ा/,
      /लकवा/,
      /फालिज/,
      /एका\s*बाजू(ला|ने)\s*(अशक्तपणा|बधिरपणा|बधीर|सुन्न)/,
      /अचानक\s*(अशक्तपणा|सुन्नपणा|बधिरपणा)/,
      /(चेहरा|तोंड)\s*वाकड/,
      /अर्धांगवायू/,
      /पक्षघात/,
      /\b(lakwa|falij|ardhangvayu|pakshaghat)\b/i,
      /\bek\s+taraf\s+(kam[zj]ori|sun+n?|sunn?pan)\b/i,
      /\b(muh|munh|chehra)\s+tedh?[ae]\b/i,
      /\beka\s+bajula\s+(sunn|ashaktapana)\b/i,
    ],
  },
  {
    category: 'slurred_speech',
    patterns: [
      /\bslurr(ed|ing)\s+speech\b/i,
      /\bspeech\s+(is\s+)?slurr(ed|ing)\b/i,
      /\b(trouble|difficulty|unable)\s+(to\s+)?speak(ing)?\b/i,
      /\b(can'?t|cannot)\s+speak\s+clearly\b/i,
      /बोलने\s*में\s*(लड़खड़ा|दिक्कत|तकलीफ)/,
      /(जुबान|आवाज)\s*लड़खड़ा/,
      /स्पष्ट\s*नहीं\s*बोल/,
      /बोलताना\s*अडखळ/,
      /बोलणे\s*अडखळ/,
      /जीभ\s*अडखळ/,
      /अस्पष्ट\s*बोल/,
      /बोलता\s*येत\s*नाही/,
      /\bbolne\s+(mei?n?|mai?n?)\s+(dik+at|takl(ee|i)f|pareshani|ladkhada)/i,
      /\bzubaan\s+ladkhada/i,
      /\bbolne\s+adkhal/i,
    ],
  },
  {
    category: 'severe_bleeding',
    patterns: [
      /\b(severe|heavy|uncontrollable|profuse|non[\s-]?stop)\s+bleeding\b/i,
      /\bbleeding\s+(heavily|severely|uncontrollably|won'?t\s+stop)\b/i,
      /\b(won'?t|will\s+not)\s+stop\s+bleeding\b/i,
      /\bcough(ing)?\s+(up\s+)?blood\b/i,
      /बहुत\s*(ज्यादा\s*)?खून\s*बह/,
      /ज्यादा\s*खून\s*बह/,
      /खून\s*नहीं\s*रुक/,
      /(तेज|भारी)\s*रक्तस्राव/,
      /खांसी\s*में\s*खून/,
      /(जास्त|तीव्र|भरपूर)\s*रक्तस्राव/,
      /भरपूर\s*रक्त\s*वाह/,
      /रक्त\s*थांबत\s*नाही/,
      /खोकल्यातून\s*रक्त/,
      /\bbahut\s+kh(oo|u)n\s+bah/i,
      /\bkh(oo|u)n\s+nahi[n]?\s+ruk/i,
      /\bkaa?l[aei]\s+(potty|potti|latrine|tatti)\b/i,
      /\bjast\s+raktasrav\b/i,
      /\brakta\s+thambat\s+nahi\b/i,
    ],
  },
  {
    category: 'vomiting_blood',
    patterns: [
      /\bvomit(ing|ed)?\s+blood\b/i,
      /\bthrowing\s+up\s+blood\b/i,
      /\bblood\s+in\s+(my\s+)?vomit\b/i,
      /\bbloody\s+vomit\b/i,
      /\bcoffee[\s-]?ground\s+vomit\b/i,
      /खून\s*की\s*उल्टी/,
      /उल्टी\s*में\s*खून/,
      /रक्ताची\s*उलटी/,
      /उलटी(तून|त)\s*रक्त/,
      /\bkh(oo|u)n\s+ki\s+ulti\b/i,
      /\bulti\s+(mei?n?|mai?n?)\s+kh(oo|u)n\b/i,
      /\braktachi\s+ulti\b/i,
      /\bultit(un)?\s+rakta\b/i,
    ],
  },
  {
    category: 'seizure',
    patterns: [
      /\bseizures?\b/i,
      /\bconvulsions?\b/i,
      /\bepileptic\s+fit\b/i,
      /\bfits\b/i,
      /\b(having|had)\s+(a\s+)?fits?\b/i,
      /\bfit\s+(aa?y[aei]|aa\s+rah[aei]|pad[aei]|aali|yete)\b/i,
      /\bshaking\s+uncontrollably\b/i,
      /दौरा/,
      /दौरे/,
      /मिर्गी/,
      /झटके\s*(आ|लग)/,
      /फिट\s*(ये|आली|येत)/,
      /फिट्स/,
      /आकडी/,
      /मिरगी/,
      /\b(mirgi|daura|daure|jhatke|zhatke|akadi)\b/i,
      /\bdaur[ae]\s+pad/i,
      /\bjhatk[ae]\s+(aa\s+rah[aei]|lag\s+rah[aei]|aa?y[aei])/i,
    ],
  },
  {
    category: 'severe_allergic_reaction',
    patterns: [
      /\bsevere\s+allergic\s+reaction\b/i,
      /\banaphylaxis\b/i,
      /\b(throat|tongue|lips?)\s+(is\s+|are\s+)?swell(ing|ed)\b/i,
      /\bswollen\s+(throat|tongue|lips?)\b/i,
      /\bthroat\s+(is\s+)?closing\b/i,
      /गंभीर\s*एलर्जी/,
      /(गले|जीभ|होंठ)\s*(में\s*सूजन|सूज)/,
      /गला\s*सूज/,
      /तीव्र\s*(अॅलर्जी|ॲलर्जी)/,
      /(घशात|घसा|जीभ|ओठ)\s*(सूज|सुज)/,
      /\bgambhir\s+allergy\b/i,
      /\btivra\s+allergy\b/i,
      /\b(gala|ghasa|jeebh)\s+suj/i,
    ],
  },
];

// Compound warning signs: both parts must appear in the text
const BLACK_STOOL_PATTERNS: RegExp[] = [
  /\b(black|tarry)\s+(stool|stools|poop|motion|motions)\b/i,
  /\bmelena\b/i,
  /काला\s*मल/,
  /काले\s*रंग\s*का\s*मल/,
  /काली\s*(लैट्रिन|पॉटी|टट्टी)/,
  /काळी\s*(शौच|विष्ठा)/,
  /काळ्या\s*रंगाची\s*शौच/,
  /\bkaa?l[aei]\s+mal\b/i,
  /\bkaa?l[aei]\s+(potty|potti|shauch|latrine|tatti)\b/i,
];

const DIZZINESS_PATTERNS: RegExp[] = [
  /\bdizz(y|iness)\b/i,
  /\blightheaded(ness)?\b/i,
  /\bfaint(ing|ness)?\b/i,
  /चक्कर/,
  /भोवळ/,
  /गरगर/,
  /\b(chakkar|bhoval)\b/i,
];

const FEVER_PATTERNS: RegExp[] = [
  /\b(high|very\s+high|severe)\s+fever\b/i,
  /\bfever\b/i,
  /तेज\s*बुखार/,
  /बहुत\s*बुखार/,
  /बुखार/,
  /तीव्र\s*ताप/,
  /खूप\s*ताप/,
  /जास्त\s*ताप/,
  /ताप/,
  /\b(tez\s+)?bukhar\b/i,
  /\b(khup|tivra)\s+tap\b/i,
];

const CONFUSION_OR_STIFF_NECK_PATTERNS: RegExp[] = [
  /\bconfus(ed|ion)\b/i,
  /\bdisorient(ed|ation)\b/i,
  /\bdeliri(ous|um)\b/i,
  /\bstiff\s+neck\b/i,
  /\bneck\s+(stiffness|is\s+stiff)\b/i,
  /\b(can'?t|cannot)\s+bend\s+(my\s+)?neck\b/i,
  /भ्रम/,
  /बहकी/,
  /बेसुध/,
  /गर्दन\s*(अकड़|में\s*अकड़न|सख्त)/,
  /गोंधळ/,
  /मान\s*(आखड|ताठ)/,
  /मानेत\s*ताठरपणा/,
  /\bgardan\s+akad/i,
  /\bman\s+akhad/i,
];

function matchesAny(text: string, patterns: RegExp[]): boolean {
  return patterns.some((pattern) => pattern.test(text));
}

export function checkEmergencySymptoms(rawText: string): EmergencyCheckResult {
  const text = rawText.trim().replace(/\s+/g, ' ');
  if (!text) {
    return { isEmergency: false, isSelfHarm: false, matchedCategories: [] };
  }

  const matchedCategories: string[] = [];

  const isSelfHarm = matchesAny(text, SELF_HARM_PATTERNS);
  if (isSelfHarm) {
    matchedCategories.push('suicide_or_self_harm');
  }

  for (const group of DIRECT_EMERGENCY_CATEGORIES) {
    if (matchesAny(text, group.patterns)) {
      matchedCategories.push(group.category);
    }
  }

  if (
    matchesAny(text, BLACK_STOOL_PATTERNS) &&
    matchesAny(text, DIZZINESS_PATTERNS)
  ) {
    matchedCategories.push('black_stools_with_dizziness');
  }

  if (
    matchesAny(text, FEVER_PATTERNS) &&
    matchesAny(text, CONFUSION_OR_STIFF_NECK_PATTERNS)
  ) {
    matchedCategories.push('fever_with_confusion_or_stiff_neck');
  }

  return {
    isEmergency: matchedCategories.length > 0,
    isSelfHarm,
    matchedCategories,
  };
}

// Step 3: strictly keep ONLY exact canonical names that exist in testInfo.ts.
const EXACT_TEST_INFO_MAP = new Map<string, TestInfoEntry>(
  TEST_INFO_LIST.map((entry) => [entry.canonicalName, entry])
);

export function filterValidSuggestedTests(
  rawTests: SuggestedTestItem[]
): ValidatedSuggestedTest[] {
  const kept: ValidatedSuggestedTest[] = [];
  const seen = new Set<string>();

  for (const item of rawTests) {
    if (typeof item.name !== 'string') {
      continue;
    }
    const exactName = item.name.trim();
    const info = EXACT_TEST_INFO_MAP.get(exactName);
    if (!info || seen.has(exactName)) {
      continue;
    }
    seen.add(exactName);
    kept.push({
      name: exactName,
      why: typeof item.why === 'string' ? item.why.trim() : '',
      what_it_shows:
        typeof item.what_it_shows === 'string'
          ? item.what_it_shows.trim()
          : '',
      info,
    });
    if (kept.length >= 4) {
      break;
    }
  }

  return kept;
}
