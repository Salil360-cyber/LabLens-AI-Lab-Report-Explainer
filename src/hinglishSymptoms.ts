export interface SymptomConversionResult {
  originalText: string;
  englishText: string;
  wasConverted: boolean;
}

interface DictionaryRule {
  pattern: RegExp;
  replacement: string;
}

/**
 * Ordered Hinglish / Hindi / Marathi -> simple English symptom dictionary.
 * Multi-word phrases come BEFORE single-word terms so composite symptoms
 * (e.g. "peela peshab", "pairon mein sujan", "baar baar") convert cleanly.
 *
 * NOTE: Always run checkEmergencySymptoms() on the ORIGINAL user text first,
 * before invoking convertSymptomsToEnglish().
 */
const SYMPTOM_DICTIONARY_RULES: readonly DictionaryRule[] = [
  // Multi-word Hinglish phrases (matched case-insensitively after collapsing spaces)
  {
    pattern: /\bpair(on|o)?\s+(mei?n?|mai?n?)\s+suja?n\b/gi,
    replacement: 'swelling in feet',
  },
  {
    pattern: /\bpay(an|a)?var\s+suj\b/gi,
    replacement: 'swelling in feet',
  },
  {
    pattern: /\b(peela|pila)\s+(peshaa?b|pishaa?b)\b/gi,
    replacement: 'yellow urine',
  },
  {
    pattern: /\bpivl[ie]\s+laghvi\b/gi,
    replacement: 'yellow urine',
  },
  {
    pattern: /\b(aa?nkhei?n|aa?nkhe)\s+(peel[ie]|pil[ie])\b/gi,
    replacement: 'yellow eyes',
  },
  {
    pattern: /\bdole\s+pivle\b/gi,
    replacement: 'yellow eyes',
  },
  {
    pattern: /\bchehra\s+(peela|pila)\b/gi,
    replacement: 'pale face',
  },
  {
    pattern: /\bsaa?ns\s+phool(na|ti|ta|rahi|raha)?\b/gi,
    replacement: 'breathlessness',
  },
  {
    pattern: /\bdhap\s+lag(ne|te|li)?\b/gi,
    replacement: 'breathlessness',
  },
  {
    pattern: /\b(pyaa?s\s+(zyaa?da|jyaa?da|bahut)|(zyaa?da|jyaa?da|bahut)\s+pyaa?s)\b/gi,
    replacement: 'excessive thirst',
  },
  {
    pattern: /\bjast\s+tahan\b/gi,
    replacement: 'excessive thirst',
  },
  {
    pattern: /\b[vw]ajan\s+kam(\s+hona|\s+ho\s+raha|\s+ho\s+rahi)?\b/gi,
    replacement: 'weight loss',
  },
  {
    pattern: /\b[vw]ajan\s+kami\s+hone\b/gi,
    replacement: 'weight loss',
  },
  {
    pattern: /\bn(ee|i)nd\s+nahi[n]?(\s+aa?ti)?\b/gi,
    replacement: 'poor sleep',
  },
  {
    pattern: /\bzhop\s+yet\s+nahi\b/gi,
    replacement: 'poor sleep',
  },
  {
    pattern: /\bbaa?l\s+(jhadna|jhad\s+rahe|girna|gir\s+rahe)\b/gi,
    replacement: 'hair fall',
  },
  {
    pattern: /\bkes\s+gal(ne|tat|at)\b/gi,
    replacement: 'hair fall',
  },
  {
    pattern: /\b(dhadkan\s+te[zj]|te[zj]\s+dhadkan)\b/gi,
    replacement: 'fast heartbeat',
  },
  {
    pattern: /\bbaa?r\s+baa?r\b/gi,
    replacement: 'frequent',
  },
  {
    pattern: /\b(sir|sar)\s+dard\b/gi,
    replacement: 'headache',
  },
  {
    pattern: /\bpet\s+dard\b/gi,
    replacement: 'stomach pain',
  },
  {
    pattern: /\b(shareer|sharir|badan)\s+dard\b/gi,
    replacement: 'body ache',
  },

  // Multi-word Devanagari Hindi & Marathi phrases
  { pattern: /पैरों\s*में\s*सूजन/g, replacement: 'swelling in feet' },
  { pattern: /पायांवर\s*सूज/g, replacement: 'swelling in feet' },
  { pattern: /पीला\s*पेशाब/g, replacement: 'yellow urine' },
  { pattern: /पिवळी\s*लघवी/g, replacement: 'yellow urine' },
  { pattern: /आं?खें\s*पीली/g, replacement: 'yellow eyes' },
  { pattern: /डोळे\s*पिवळे/g, replacement: 'yellow eyes' },
  { pattern: /चेहरा\s*पीला/g, replacement: 'pale face' },
  { pattern: /सांस\s*फूलना/g, replacement: 'breathlessness' },
  { pattern: /धाप\s*लागणे/g, replacement: 'breathlessness' },
  { pattern: /(ज्यादा\s*प्यास|प्यास\s*ज्यादा)/g, replacement: 'excessive thirst' },
  { pattern: /जास्त\s*तहान/g, replacement: 'excessive thirst' },
  { pattern: /वजन\s*कम\s*होना/g, replacement: 'weight loss' },
  { pattern: /वजन\s*कमी\s*होणे/g, replacement: 'weight loss' },
  { pattern: /नींद\s*नहीं\s*आती/g, replacement: 'poor sleep' },
  { pattern: /झोप\s*येत\s*नाही/g, replacement: 'poor sleep' },
  { pattern: /बाल\s*झड़ना/g, replacement: 'hair fall' },
  { pattern: /केस\s*गळणे/g, replacement: 'hair fall' },
  { pattern: /धड़कन\s*तेज/g, replacement: 'fast heartbeat' },
  { pattern: /बार[\s-]*बार/g, replacement: 'frequent' },
  { pattern: /वारंवार/g, replacement: 'frequent' },
  { pattern: /सिर\s*दर्द/g, replacement: 'headache' },
  { pattern: /डोकेदुखी/g, replacement: 'headache' },
  { pattern: /पेट\s*दर्द/g, replacement: 'stomach pain' },
  { pattern: /पोटदुखी/g, replacement: 'stomach pain' },
  { pattern: /(शरीर|बदन)\s*दर्द/g, replacement: 'body ache' },
  { pattern: /अंगदुखी/g, replacement: 'body ache' },

  // Single-word Hinglish terms
  { pattern: /\b(peshaa?b|pishaa?b|laghvi)\b/gi, replacement: 'urination' },
  { pattern: /\b(jalan|jaljal)\b/gi, replacement: 'burning' },
  { pattern: /\b(bukhaa?r|taa?p)\b/gi, replacement: 'fever' },
  { pattern: /\b(thakaa?n|thakava|thakwa)\b/gi, replacement: 'tiredness' },
  { pattern: /\b(kam[zj]ori|ashaktapana)\b/gi, replacement: 'weakness' },
  { pattern: /\b(chak+ar|bhoval)\b/gi, replacement: 'dizziness' },
  { pattern: /\bdokedukhi\b/gi, replacement: 'headache' },
  { pattern: /\bpotdukhi\b/gi, replacement: 'stomach pain' },
  { pattern: /\bangdukhi\b/gi, replacement: 'body ache' },
  { pattern: /\b(ultiy(an|a)|ulti)\b/gi, replacement: 'vomiting' },
  { pattern: /\b(dast|julab)\b/gi, replacement: 'loose motions' },
  { pattern: /\b(khaa?nsi|khokla)\b/gi, replacement: 'cough' },
  { pattern: /\b(khujli|khaa?j)\b/gi, replacement: 'itching' },
  { pattern: /\bvaramvar\b/gi, replacement: 'frequent' },
  { pattern: /\bdhadhad\b/gi, replacement: 'fast heartbeat' },

  // Single-word Devanagari Hindi & Marathi terms
  { pattern: /पेशाब|लघवी/g, replacement: 'urination' },
  { pattern: /जलन|जळजळ/g, replacement: 'burning' },
  { pattern: /बुखार|ताप/g, replacement: 'fever' },
  { pattern: /थकान|थकवा/g, replacement: 'tiredness' },
  { pattern: /कमजोरी|अशक्तपणा/g, replacement: 'weakness' },
  { pattern: /चक्कर|भोवळ/g, replacement: 'dizziness' },
  { pattern: /उल्टी|उलटी/g, replacement: 'vomiting' },
  { pattern: /दस्त|जुलाब/g, replacement: 'loose motions' },
  { pattern: /खांसी|खोकला/g, replacement: 'cough' },
  { pattern: /खुजली|खाज/g, replacement: 'itching' },

  // Common Hinglish / Hindi / Marathi connectors & intensifiers
  { pattern: /\b(aur|aani)\b/gi, replacement: 'and' },
  { pattern: /और|आणि/g, replacement: 'and' },
  { pattern: /\b(bahut|bohot|khup)\b/gi, replacement: 'very' },
  { pattern: /बहुत|खूप/g, replacement: 'very' },
];

export function convertSymptomsToEnglish(
  rawText: string
): SymptomConversionResult {
  const originalText = rawText.trim().replace(/\s+/g, ' ');
  if (!originalText) {
    return {
      originalText: '',
      englishText: '',
      wasConverted: false,
    };
  }

  let englishText = originalText;
  for (const rule of SYMPTOM_DICTIONARY_RULES) {
    englishText = englishText.replace(rule.pattern, rule.replacement);
  }

  englishText = englishText.replace(/\s+/g, ' ').trim();

  return {
    originalText,
    englishText,
    wasConverted: englishText.toLowerCase() !== originalText.toLowerCase(),
  };
}
