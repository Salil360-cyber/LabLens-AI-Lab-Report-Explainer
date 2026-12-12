// Runs the app's own rule engine (src/rules.ts) on data/all_reports.json
// and writes results/app_results.csv in the export format.
// Then compare with:  python scripts/check_results.py results/app_results.csv
import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { evaluateReport, buildReportsCsv } from '../src/rules';

const reports = JSON.parse(readFileSync('data/all_reports.json', 'utf8'));
const evaluations = reports.map((r: any) => evaluateReport(r));
mkdirSync('results', { recursive: true });
writeFileSync('results/app_results.csv', buildReportsCsv(reports, evaluations));
console.log(`Wrote results/app_results.csv for ${reports.length} reports`);
