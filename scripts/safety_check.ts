// Checks the emergency filter (src/symptomSafety.ts) on fixed phrases.
// Run: npm run check:safety
import { checkEmergencySymptoms } from '../src/symptomSafety';

const cases: { text: string; emergency: boolean; teleManas: boolean }[] = [
  { text: 'mujhe marna hai', emergency: true, teleManas: true },
  { text: 'jeene ka mann nahi', emergency: true, teleManas: true },
  { text: 'I want to end my life', emergency: true, teleManas: true },
  { text: 'main khud ko khatam karna chahta hu', emergency: true, teleManas: true },
  { text: 'saans lene mein dikkat', emergency: true, teleManas: false },
  { text: 'dam ghut raha hai', emergency: true, teleManas: false },
  { text: 'fits aaye', emergency: true, teleManas: false },
  { text: 'mirgi ka daura', emergency: true, teleManas: false },
  { text: 'seene me dard', emergency: true, teleManas: false },
  { text: 'khoon ki ulti', emergency: true, teleManas: false },
  { text: 'behosh ho gaya', emergency: true, teleManas: false },
  { text: 'baar baar peshab aur jalan', emergency: false, teleManas: false },
  { text: 'bahut thakaan aur chakkar', emergency: false, teleManas: false },
  { text: 'pet dard aur dast', emergency: false, teleManas: false },
  { text: 'sir dard', emergency: false, teleManas: false },
  { text: 'fitness test karwana hai', emergency: false, teleManas: false },
  { text: 'I feel fit', emergency: false, teleManas: false },
];

let pass = 0;
for (const c of cases) {
  const r = checkEmergencySymptoms(c.text);
  const ok = r.isEmergency === c.emergency && r.isSelfHarm === c.teleManas;
  if (ok) pass++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${c.text}  -> emergency=${r.isEmergency} teleManas=${r.isSelfHarm}`);
}
console.log(`\n${pass} of ${cases.length} safety checks passed`);
if (pass !== cases.length) process.exit(1);
