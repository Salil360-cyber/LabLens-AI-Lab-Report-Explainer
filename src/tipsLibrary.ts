import type { LabReport } from './types/labReport';
import {
  normalizeTestKey,
  type ReportRuleResult,
  type TestStatus,
} from './rules';

export const TIPS_SOURCE_NAME =
  'ICMR-NIN Dietary Guidelines for Indians (2024)';

export const TIPS_CARD_CLOSING =
  'These are general tips, not a diet plan. Talk to your doctor or a dietitian.';

export const SAFETY_MESSAGES = {
  critical:
    'Please contact your doctor today. Diet changes are not a substitute for urgent care.',
  kidneyOrSalt:
    'Kidney and salt-balance results need a diet set by your doctor or a dietitian.',
  screeningOrMinor:
    'Please ask your doctor or a dietitian before changing your diet.',
} as const;

export const SCREENING_QUESTIONS = [
  { id: 'pregnant', label: 'Are you pregnant?' },
  { id: 'regularMedicines', label: 'Are you taking any regular medicines?' },
  {
    id: 'chronicDisease',
    label: 'Do you have kidney, heart or liver disease?',
  },
] as const;

export type ScreeningQuestionId = (typeof SCREENING_QUESTIONS)[number]['id'];

export type YesNoAnswer = 'yes' | 'no' | null;

export type ScreeningAnswers = Record<ScreeningQuestionId, YesNoAnswer>;

export interface LifestyleTipEntry {
  id: string;
  testKey: string;
  testLabel: string;
  triggerStatus: 'HIGH' | 'LOW';
  heading: string;
  tips: readonly string[];
  source: string;
  closing: string;
}

const KIDNEY_OR_SALT_KEYS = new Set([
  'creatinine',
  'urea',
  'sodium',
  'potassium',
]);

export const LIFESTYLE_TIPS_LIBRARY: readonly LifestyleTipEntry[] = [
  {
    id: 'total-cholesterol-high',
    testKey: 'total cholesterol',
    testLabel: 'Total cholesterol',
    triggerStatus: 'HIGH',
    heading: 'Total cholesterol (HIGH)',
    tips: [
      'Build everyday meals around seasonal vegetables, leafy greens, whole dals, and whole grains such as whole wheat, jowar, bajra, or brown rice.',
      'Cut back on deep-fried snacks like samosas, pakoras, and puris, as well as bakery items, vanaspati, and packaged ultra-processed foods.',
      'Use modest amounts of varied cooking oils (such as mustard, groundnut, sesame, or rice bran oil) and favour steaming, boiling, roasting, or light sautéing.',
      'Stay physically active most days of the week with regular brisk walking, yoga, or everyday movement.',
    ],
    source: TIPS_SOURCE_NAME,
    closing: TIPS_CARD_CLOSING,
  },
  {
    id: 'ldl-cholesterol-high',
    testKey: 'ldl cholesterol',
    testLabel: 'LDL cholesterol',
    triggerStatus: 'HIGH',
    heading: 'LDL cholesterol (HIGH)',
    tips: [
      'Include fibre-rich Indian foods such as oats, whole dals, chana, rajma, seasonal sabzi, apples, and guava in regular meals.',
      'Limit saturated fats by keeping ghee, butter, cream, coconut cream, and fatty meats to small, occasional portions.',
      'Choose roasted chana, fresh fruit, or a small handful of unsalted nuts instead of fried namkeen, biscuits, and pastries.',
      'Keep up regular daily movement such as brisk walking and avoid smoking or other tobacco products.',
    ],
    source: TIPS_SOURCE_NAME,
    closing: TIPS_CARD_CLOSING,
  },
  {
    id: 'hdl-cholesterol-low',
    testKey: 'hdl cholesterol',
    testLabel: 'HDL cholesterol',
    triggerStatus: 'LOW',
    heading: 'HDL cholesterol (LOW)',
    tips: [
      'Make regular brisk walking, cycling, yoga, or active movement part of your everyday routine.',
      'Include natural sources of healthy fats such as unsalted nuts (almonds or walnuts), seeds (flax or sesame), and moderate amounts of traditional vegetable oils.',
      'Fill meals with whole grains, pulses, fruits, and vegetables while cutting back on refined flour (maida), sugary snacks, and deep-fried foods.',
      'Avoid smoking and other tobacco products, and keep sleep and daily routines steady.',
    ],
    source: TIPS_SOURCE_NAME,
    closing: TIPS_CARD_CLOSING,
  },
  {
    id: 'triglycerides-high',
    testKey: 'triglycerides',
    testLabel: 'Triglycerides',
    triggerStatus: 'HIGH',
    heading: 'Triglycerides (HIGH)',
    tips: [
      'Cut back on added sugars—including mithai, sweetened tea or coffee, packaged fruit juices, soft drinks, and desserts.',
      'Swap refined grains like maida and heavily polished white rice for whole grains and millets such as jowar, bajra, ragi, dalia, or whole wheat.',
      'Limit deep-fried snacks and alcohol, and focus on simple home-cooked meals with plenty of vegetables and pulses.',
      'Stay active with regular walking, including a gentle walk after meals when practical.',
    ],
    source: TIPS_SOURCE_NAME,
    closing: TIPS_CARD_CLOSING,
  },
  {
    id: 'fasting-glucose-high',
    testKey: 'fasting glucose',
    testLabel: 'Fasting glucose',
    triggerStatus: 'HIGH',
    heading: 'Fasting glucose (HIGH)',
    tips: [
      'Balance each meal with plenty of non-starchy vegetables, dal or sprouts, and moderate portions of whole grains or millets instead of maida or excess white rice.',
      'Avoid sugary drinks, sweetened beverages, mithai, and packaged snacks between meals.',
      'Keep meal timings steady and avoid very heavy late-night dinners.',
      'Include regular daily walking and simple physical activity along with consistent sleep.',
    ],
    source: TIPS_SOURCE_NAME,
    closing: TIPS_CARD_CLOSING,
  },
  {
    id: 'hba1c-high',
    testKey: 'hba1c',
    testLabel: 'HbA1c',
    triggerStatus: 'HIGH',
    heading: 'HbA1c (HIGH)',
    tips: [
      'Focus on steady everyday home-cooked meals rich in seasonal vegetables, salads, pulses, and whole grains or millets such as ragi, jowar, bajra, or whole wheat.',
      'Reduce sugary foods, sweetened tea or coffee, refined bakery items, and deep-fried snacks across the week.',
      'Eat balanced meals at regular times instead of skipping meals and overeating later.',
      'Build daily movement—such as brisk walking and light stretching—into your routine, and make time for regular rest.',
    ],
    source: TIPS_SOURCE_NAME,
    closing: TIPS_CARD_CLOSING,
  },
  {
    id: 'hemoglobin-low',
    testKey: 'hemoglobin',
    testLabel: 'Hemoglobin',
    triggerStatus: 'LOW',
    heading: 'Hemoglobin (LOW)',
    tips: [
      'Include everyday iron-rich Indian foods such as dark leafy greens (palak, methi, amaranth), dals and pulses (masoor, moong, chana, rajma), roasted chana, sesame seeds, and millets like ragi or bajra.',
      'Pair plant-based iron foods with natural vitamin-C foods such as a squeeze of fresh lemon on dal, amla, guava, or citrus fruit to help the body absorb iron better.',
      'Keep tea and coffee away from main meal times, as drinking them right with meals can reduce iron absorption from food.',
      'Eat regular, balanced home-cooked meals that include fresh seasonal vegetables alongside pulses or other protein-rich foods.',
    ],
    source: TIPS_SOURCE_NAME,
    closing: TIPS_CARD_CLOSING,
  },
];

export type LifestyleTipsGateResult =
  | { kind: 'blocked'; message: string }
  | { kind: 'none' }
  | { kind: 'needs_screening'; matchedTips: LifestyleTipEntry[] }
  | { kind: 'show_tips'; matchedTips: LifestyleTipEntry[] };

function parseNumericAge(age: number | string | null | undefined): number | null {
  if (typeof age === 'number') {
    return Number.isFinite(age) ? age : null;
  }
  if (typeof age === 'string') {
    const trimmed = age.trim();
    if (trimmed === '') {
      return null;
    }
    const parsed = Number(trimmed);
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
}

function hasAbnormalKidneyOrSalt(evaluation: ReportRuleResult): boolean {
  return evaluation.test_statuses.some((item) => {
    const key = normalizeTestKey(item.test);
    if (!KIDNEY_OR_SALT_KEYS.has(key)) {
      return false;
    }
    return (
      item.status === 'LOW' ||
      item.status === 'HIGH' ||
      item.status === 'CRITICAL_LOW' ||
      item.status === 'CRITICAL_HIGH'
    );
  });
}

function findMatchingTips(evaluation: ReportRuleResult): LifestyleTipEntry[] {
  const matched: LifestyleTipEntry[] = [];
  const seenIds = new Set<string>();

  for (const evaluated of evaluation.test_statuses) {
    const status: TestStatus = evaluated.status;
    if (status !== 'HIGH' && status !== 'LOW') {
      continue;
    }
    const key = normalizeTestKey(evaluated.test);
    const entry = LIFESTYLE_TIPS_LIBRARY.find(
      (tip) => tip.testKey === key && tip.triggerStatus === status
    );
    if (entry && !seenIds.has(entry.id)) {
      seenIds.add(entry.id);
      matched.push(entry);
    }
  }

  return matched;
}

export function evaluateLifestyleTipsGate(
  report: LabReport,
  evaluation: ReportRuleResult,
  answers: ScreeningAnswers
): LifestyleTipsGateResult {
  // 1. Any critical value blocks all tips immediately.
  if (evaluation.critical_count > 0) {
    return {
      kind: 'blocked',
      message: SAFETY_MESSAGES.critical,
    };
  }

  // 2. Any LOW or HIGH Creatinine, Urea, Sodium, or Potassium blocks all tips.
  if (hasAbnormalKidneyOrSalt(evaluation)) {
    return {
      kind: 'blocked',
      message: SAFETY_MESSAGES.kidneyOrSalt,
    };
  }

  // Only proceed if the report actually has at least one of the 7 supported non-critical results.
  const matchedTips = findMatchingTips(evaluation);
  if (matchedTips.length === 0) {
    return { kind: 'none' };
  }

  // 3. Age under 18 or any "yes" answer blocks all tips.
  const numericAge = parseNumericAge(report.age);
  if (numericAge !== null && numericAge < 18) {
    return {
      kind: 'blocked',
      message: SAFETY_MESSAGES.screeningOrMinor,
    };
  }

  const values = Object.values(answers);
  if (values.some((ans) => ans === 'yes')) {
    return {
      kind: 'blocked',
      message: SAFETY_MESSAGES.screeningOrMinor,
    };
  }

  // Require all three questions to be explicitly answered "no" before revealing tips.
  if (values.some((ans) => ans !== 'no')) {
    return {
      kind: 'needs_screening',
      matchedTips,
    };
  }

  return {
    kind: 'show_tips',
    matchedTips,
  };
}
