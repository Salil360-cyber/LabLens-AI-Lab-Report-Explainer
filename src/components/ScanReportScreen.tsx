import { useRef, useState, type ChangeEvent, type DragEvent } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Camera,
  Check,
  Image as ImageIcon,
  Info,
  Loader2,
  Plus,
  Trash2,
} from 'lucide-react';
import type {
  CultureReport,
  CultureSensitivity,
  LabReport,
  LabTestResult,
} from '../types/labReport';

interface EditableTestRow {
  id: string;
  test: string;
  value: string;
  unit: string;
  ref_low: string;
  ref_high: string;
}

interface EditableSensitivityRow {
  id: string;
  antibiotic: string;
  result: 'S' | 'I' | 'R';
}

interface EditableCulture {
  specimen: string;
  organism: string;
  colony_count: string;
  sensitivity: EditableSensitivityRow[];
}

interface ScanApiResponse {
  panel?: string | null;
  tests?: LabTestResult[];
  culture?: CultureReport | null;
  error?: string;
}

interface ScanReportScreenProps {
  onCancel: () => void;
  onConfirmReport: (report: Omit<LabReport, 'report_id'>) => void;
}

let rowCounter = 0;
function nextRowId(): string {
  rowCounter += 1;
  return `scan-row-${rowCounter}`;
}

function parseDraftNumber(raw: string): number | null {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') {
    return null;
  }
  if (/^-?\d+(\.\d+)?$/.test(cleaned)) {
    const parsed = Number(cleaned);
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
}

function parseDraftValue(raw: string): number | string | null {
  const trimmed = raw.trim();
  if (trimmed === '') {
    return null;
  }
  const asNum = parseDraftNumber(trimmed);
  return asNum !== null ? asNum : trimmed;
}

async function prepareImagePayload(
  file: File
): Promise<{ mimeType: 'image/jpeg' | 'image/png'; data: string }> {
  const lowerName = file.name.toLowerCase();
  const isJpeg =
    file.type === 'image/jpeg' ||
    lowerName.endsWith('.jpg') ||
    lowerName.endsWith('.jpeg');
  const isPng = file.type === 'image/png' || lowerName.endsWith('.png');

  if (!isJpeg && !isPng) {
    throw new Error('Please choose a JPG or PNG image of a printed lab report.');
  }

  const targetMime: 'image/jpeg' | 'image/png' = isPng
    ? 'image/png'
    : 'image/jpeg';

  // Resize very large phone camera photos in memory only so uploads are fast and readable.
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () =>
        reject(new Error('Could not read this image file. Please try another photo.'));
      el.src = objectUrl;
    });

    const maxDimension = 1800;
    const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
    const width = Math.max(1, Math.round(img.width * scale));
    const height = Math.max(1, Math.round(img.height * scale));

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Could not process this image in the browser.');
    }
    ctx.drawImage(img, 0, 0, width, height);

    const outputMime: 'image/jpeg' | 'image/png' =
      scale < 1 ? 'image/jpeg' : targetMime;
    const dataUrl = canvas.toDataURL(
      outputMime,
      outputMime === 'image/jpeg' ? 0.88 : undefined
    );
    const commaIdx = dataUrl.indexOf(',');
    if (commaIdx === -1) {
      throw new Error('Could not prepare this image for scanning.');
    }
    return {
      mimeType: outputMime,
      data: dataUrl.slice(commaIdx + 1),
    };
  } finally {
    // Immediately revoke object URL — never retain or save the photo.
    URL.revokeObjectURL(objectUrl);
  }
}

export function ScanReportScreen({
  onCancel,
  onConfirmReport,
}: ScanReportScreenProps) {
  const [isScanning, setIsScanning] = useState(false);
  const [scanError, setScanError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const [hasDraft, setHasDraft] = useState(false);
  const [panel, setPanel] = useState('');
  const [testRows, setTestRows] = useState<EditableTestRow[]>([]);
  const [culture, setCulture] = useState<EditableCulture | null>(null);

  const cameraInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);

  const handleImageFile = async (file: File) => {
    setScanError(null);
    setIsScanning(true);

    try {
      const payload = await prepareImagePayload(file);

      const response = await fetch('/api/scan-report', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const body = (await response.json().catch(() => ({}))) as ScanApiResponse;

      if (!response.ok) {
        setScanError(
          body.error ||
            'Could not read this photo clearly. Please take or choose a clearer photo of a printed lab report.'
        );
        return;
      }

      const extractedTests: EditableTestRow[] = (body.tests ?? []).map(
        (item) => ({
          id: nextRowId(),
          test: item.test ?? '',
          value:
            item.value !== null && item.value !== undefined
              ? String(item.value)
              : '',
          unit: item.unit ?? '',
          ref_low:
            item.ref_low !== null && item.ref_low !== undefined
              ? String(item.ref_low)
              : '',
          ref_high:
            item.ref_high !== null && item.ref_high !== undefined
              ? String(item.ref_high)
              : '',
        })
      );

      let extractedCulture: EditableCulture | null = null;
      if (body.culture) {
        extractedCulture = {
          specimen: body.culture.specimen ?? '',
          organism: body.culture.organism ?? '',
          colony_count:
            body.culture.colony_count !== null &&
            body.culture.colony_count !== undefined
              ? String(body.culture.colony_count)
              : '',
          sensitivity: (body.culture.sensitivity ?? []).map((entry) => {
            const upper = (entry.result ?? 'S').trim().toUpperCase();
            const normalized: 'S' | 'I' | 'R' =
              upper === 'R' ? 'R' : upper === 'I' ? 'I' : 'S';
            return {
              id: nextRowId(),
              antibiotic: entry.antibiotic ?? '',
              result: normalized,
            };
          }),
        };
      }

      setPanel(body.panel ?? '');
      setTestRows(extractedTests);
      setCulture(extractedCulture);
      setHasDraft(true);
    } catch (error) {
      setScanError(
        error instanceof Error
          ? error.message
          : 'Could not scan this photo. Please try again with a clearer JPG or PNG image.'
      );
    } finally {
      setIsScanning(false);
    }
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (file) {
      void handleImageFile(file);
    }
  };

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    if (!isDragging) {
      setIsDragging(true);
    }
  };

  const handleDragLeave = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (file) {
      void handleImageFile(file);
    }
  };

  const handleUpdateRow = (
    id: string,
    field: keyof Omit<EditableTestRow, 'id'>,
    value: string
  ) => {
    setTestRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, [field]: value } : row))
    );
  };

  const handleDeleteRow = (id: string) => {
    setTestRows((prev) => prev.filter((row) => row.id !== id));
  };

  const handleAddRow = () => {
    setTestRows((prev) => [
      ...prev,
      {
        id: nextRowId(),
        test: '',
        value: '',
        unit: '',
        ref_low: '',
        ref_high: '',
      },
    ]);
  };

  const handleUpdateSensitivity = (
    id: string,
    field: 'antibiotic' | 'result',
    value: string
  ) => {
    setCulture((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        sensitivity: prev.sensitivity.map((row) =>
          row.id === id
            ? {
                ...row,
                [field]:
                  field === 'result' ? (value as 'S' | 'I' | 'R') : value,
              }
            : row
        ),
      };
    });
  };

  const handleAddSensitivityRow = () => {
    setCulture((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        sensitivity: [
          ...prev.sensitivity,
          { id: nextRowId(), antibiotic: '', result: 'S' },
        ],
      };
    });
  };

  const handleDeleteSensitivityRow = (id: string) => {
    setCulture((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        sensitivity: prev.sensitivity.filter((row) => row.id !== id),
      };
    });
  };

  const handleScanAnother = () => {
    setHasDraft(false);
    setPanel('');
    setTestRows([]);
    setCulture(null);
    setScanError(null);
  };

  const handleConfirm = () => {
    const cleanedTests: LabTestResult[] = testRows
      .filter((row) => row.test.trim().length > 0)
      .map((row) => ({
        test: row.test.trim(),
        value: parseDraftValue(row.value),
        unit: row.unit.trim() || null,
        ref_low: parseDraftNumber(row.ref_low),
        ref_high: parseDraftNumber(row.ref_high),
      }));

    let cleanedCulture: CultureReport | null = null;
    if (culture) {
      const cleanedSensitivity: CultureSensitivity[] = culture.sensitivity
        .filter((entry) => entry.antibiotic.trim().length > 0)
        .map((entry) => ({
          antibiotic: entry.antibiotic.trim(),
          result: entry.result,
        }));

      const rawOrg = culture.organism.trim();
      const normalizedOrg =
        rawOrg === '' || /^no\s*growth$/i.test(rawOrg) ? null : rawOrg;

      cleanedCulture = {
        specimen: culture.specimen.trim() || null,
        organism: normalizedOrg,
        colony_count: culture.colony_count.trim() || null,
        sensitivity: cleanedSensitivity,
      };
    }

    if (cleanedTests.length === 0 && !cleanedCulture) {
      setScanError(
        'Add at least one test row with a name (or culture details) before checking the report.'
      );
      return;
    }

    onConfirmReport({
      lab: 'Scanned Lab Report',
      patient_name: 'Scanned report',
      age: null,
      sex: null,
      collected_on: null,
      panel:
        panel.trim() ||
        (cleanedCulture && cleanedTests.length === 0
          ? 'Culture Report'
          : 'Scanned Panel'),
      tests: cleanedTests,
      culture: cleanedCulture,
    });
  };

  return (
    <section aria-labelledby="scan-heading" className="space-y-6">
      <div>
        <button
          type="button"
          onClick={onCancel}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-2 py-2 -ml-2 text-base font-semibold text-[#5ED8CD] transition-colors hover:bg-[#2EC4B6]/10 hover:text-[#9DF0E7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EC4B6] whitespace-nowrap"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Back to Reports</span>
        </button>

        <h1
          id="scan-heading"
          className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#F3F8FC] sm:text-4xl"
        >
          {hasDraft
            ? 'Please check these values against your report'
            : 'Scan a lab report photo'}
        </h1>
      </div>

      {/* Privacy notice required on scan flow */}
      <div className="lab-glass-teal flex items-start gap-2.5 rounded-xl px-4 py-3.5 text-[#E6F4F8]">
        <Info
          className="mt-0.5 h-4 w-4 shrink-0 text-[#2EC4B6]"
          aria-hidden="true"
        />
        <p className="text-sm font-medium leading-relaxed text-[#E6F4F8] sm:text-base">
          The photo is used only to read the values and is not saved.
        </p>
      </div>

      {/* Hidden inputs: rear camera capture & JPG/PNG file chooser */}
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/jpeg,image/png"
        capture="environment"
        onChange={handleFileChange}
        className="sr-only"
        aria-label="Take a photo of a lab report"
      />
      <input
        ref={galleryInputRef}
        type="file"
        accept="image/jpeg,image/png,.jpg,.jpeg,.png"
        onChange={handleFileChange}
        className="sr-only"
        aria-label="Choose a JPG or PNG image of a lab report"
      />

      {scanError && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-400/45 bg-red-950/60 px-4 py-4 text-red-100"
        >
          <AlertCircle
            className="mt-0.5 h-5 w-5 shrink-0 text-red-300"
            aria-hidden="true"
          />
          <div>
            <p className="text-base font-semibold text-red-50">
              Could not read report photo
            </p>
            <p className="mt-1 text-sm leading-relaxed text-red-200 sm:text-base">
              {scanError}
            </p>
          </div>
        </div>
      )}

      {!hasDraft ? (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`lab-glass rounded-2xl border-dashed px-6 py-12 text-center transition-colors sm:px-10 sm:py-16 ${
            isDragging
              ? 'border-[#2EC4B6] bg-[#143040]/80'
              : 'border-white/20'
          }`}
        >
          {isScanning ? (
            <div className="space-y-4 py-4">
              <Loader2
                className="mx-auto h-10 w-10 animate-spin text-[#2EC4B6]"
                aria-hidden="true"
              />
              <h2 className="font-serif text-2xl font-medium text-[#F3F8FC]">
                Reading printed test rows…
              </h2>
              <p className="mx-auto max-w-md text-base text-[#B6C7D6]">
                Extracting test names, values, units, and reference ranges. You
                will review and edit every row before any checks run.
              </p>
            </div>
          ) : (
            <>
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[#2EC4B6]/30 bg-[#2EC4B6]/10 text-[#2EC4B6]">
                <Camera className="h-6 w-6" aria-hidden="true" />
              </div>

              <h2 className="mt-5 font-serif text-2xl font-medium text-[#F3F8FC]">
                Take a photo or choose a JPG / PNG image
              </h2>
              <p className="mx-auto mt-2 max-w-xl text-base leading-relaxed text-[#B6C7D6]">
                Keep the printed report flat and well lit. Patient name, phone,
                address, and ID are ignored—only test values and ranges are
                extracted for you to review.
              </p>

              <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => cameraInputRef.current?.click()}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#2EC4B6] px-6 py-3 text-base font-semibold text-[#07131C] transition-colors duration-150 hover:bg-[#45D9CC] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EC4B6] whitespace-nowrap sm:w-auto"
                >
                  <Camera className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>Take a photo</span>
                </button>

                <button
                  type="button"
                  onClick={() => galleryInputRef.current?.click()}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg border border-[#2EC4B6]/45 bg-[#102233]/80 px-6 py-3 text-base font-semibold text-[#EFF5FA] transition-colors duration-150 hover:border-[#2EC4B6] hover:bg-[#152D42] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EC4B6] whitespace-nowrap sm:w-auto"
                >
                  <ImageIcon
                    className="h-5 w-5 shrink-0 text-[#2EC4B6]"
                    aria-hidden="true"
                  />
                  <span>Choose image (JPG/PNG)</span>
                </button>
              </div>
            </>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          <p className="text-base leading-relaxed text-[#B6C7D6]">
            Correct any value, unit, or reference range, remove extra rows, or
            add a missing row. Leave a field blank if it was not printed or is
            unclear. No checks run until you press{' '}
            <span className="font-semibold text-[#F3F8FC]">
              Confirm and check
            </span>
            .
          </p>

          {/* Editable Panel Name */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 text-slate-900 sm:p-6">
            <label
              htmlFor="scan-panel-input"
              className="block text-sm font-semibold text-slate-700"
            >
              Panel
            </label>
            <input
              id="scan-panel-input"
              type="text"
              value={panel}
              onChange={(event) => setPanel(event.target.value)}
              placeholder="e.g. Complete Blood Count, Lipid Profile"
              className="mt-2 min-h-[44px] w-full max-w-md rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-base text-slate-900 placeholder:text-slate-400 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/15"
            />
          </div>

          {/* Editable Tests Table */}
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white text-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4 sm:px-6">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  Extracted test rows
                </h2>
                <p className="text-sm text-slate-500">
                  Blank value or range fields are treated as empty (null).
                </p>
              </div>
              <button
                type="button"
                onClick={handleAddRow}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-teal-700 bg-white px-4 py-2 text-sm font-semibold text-teal-800 transition-colors hover:bg-teal-50/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 whitespace-nowrap"
              >
                <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Add row</span>
              </button>
            </div>

            {testRows.length === 0 ? (
              <p className="px-5 py-8 text-base text-slate-600 sm:px-6">
                No test rows listed. Press <span className="font-semibold">Add row</span>{' '}
                to enter a test manually.
              </p>
            ) : (
              <>
                {/* Desktop editable table */}
                <div className="hidden overflow-x-auto md:block">
                  <table className="w-full border-collapse text-left">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50/70 text-sm font-semibold text-slate-600">
                        <th scope="col" className="px-4 py-3 pl-6">
                          Test
                        </th>
                        <th scope="col" className="w-32 px-3 py-3">
                          Value
                        </th>
                        <th scope="col" className="w-36 px-3 py-3">
                          Unit
                        </th>
                        <th scope="col" className="w-28 px-3 py-3">
                          Ref low
                        </th>
                        <th scope="col" className="w-28 px-3 py-3">
                          Ref high
                        </th>
                        <th scope="col" className="w-16 px-3 py-3 pr-6 text-right">
                          <span className="sr-only">Delete</span>
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {testRows.map((row) => (
                        <tr key={row.id}>
                          <td className="px-4 py-3 pl-6">
                            <input
                              type="text"
                              value={row.test}
                              onChange={(event) =>
                                handleUpdateRow(row.id, 'test', event.target.value)
                              }
                              aria-label="Test name"
                              placeholder="Test name"
                              className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/15"
                            />
                          </td>
                          <td className="px-3 py-3">
                            <input
                              type="text"
                              inputMode="decimal"
                              value={row.value}
                              onChange={(event) =>
                                handleUpdateRow(row.id, 'value', event.target.value)
                              }
                              aria-label={`${row.test || 'Test'} value`}
                              placeholder="null"
                              className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-base text-slate-900 tabular-nums placeholder:text-slate-400 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/15"
                            />
                          </td>
                          <td className="px-3 py-3">
                            <input
                              type="text"
                              value={row.unit}
                              onChange={(event) =>
                                handleUpdateRow(row.id, 'unit', event.target.value)
                              }
                              aria-label={`${row.test || 'Test'} unit`}
                              placeholder="e.g. g/dL"
                              className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 placeholder:text-slate-400 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/15"
                            />
                          </td>
                          <td className="px-3 py-3">
                            <input
                              type="text"
                              inputMode="decimal"
                              value={row.ref_low}
                              onChange={(event) =>
                                handleUpdateRow(
                                  row.id,
                                  'ref_low',
                                  event.target.value
                                )
                              }
                              aria-label={`${row.test || 'Test'} reference low`}
                              placeholder="—"
                              className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-base text-slate-900 tabular-nums placeholder:text-slate-400 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/15"
                            />
                          </td>
                          <td className="px-3 py-3">
                            <input
                              type="text"
                              inputMode="decimal"
                              value={row.ref_high}
                              onChange={(event) =>
                                handleUpdateRow(
                                  row.id,
                                  'ref_high',
                                  event.target.value
                                )
                              }
                              aria-label={`${row.test || 'Test'} reference high`}
                              placeholder="—"
                              className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-base text-slate-900 tabular-nums placeholder:text-slate-400 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/15"
                            />
                          </td>
                          <td className="px-3 py-3 pr-6 text-right">
                            <button
                              type="button"
                              onClick={() => handleDeleteRow(row.id)}
                              aria-label={`Delete ${row.test || 'row'}`}
                              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                            >
                              <Trash2 className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile editable rows */}
                <ul className="divide-y divide-slate-200 md:hidden">
                  {testRows.map((row, idx) => (
                    <li key={row.id} className="space-y-3 px-4 py-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-slate-500 tabular-nums">
                          Row {idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleDeleteRow(row.id)}
                          aria-label={`Delete ${row.test || `row ${idx + 1}`}`}
                          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                          <span>Delete</span>
                        </button>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-600">
                          Test
                        </label>
                        <input
                          type="text"
                          value={row.test}
                          onChange={(event) =>
                            handleUpdateRow(row.id, 'test', event.target.value)
                          }
                          placeholder="Test name"
                          className="mt-1 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/15"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-sm font-medium text-slate-600">
                            Value
                          </label>
                          <input
                            type="text"
                            inputMode="decimal"
                            value={row.value}
                            onChange={(event) =>
                              handleUpdateRow(row.id, 'value', event.target.value)
                            }
                            placeholder="blank = null"
                            className="mt-1 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-base text-slate-900 tabular-nums focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/15"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-600">
                            Unit
                          </label>
                          <input
                            type="text"
                            value={row.unit}
                            onChange={(event) =>
                              handleUpdateRow(row.id, 'unit', event.target.value)
                            }
                            placeholder="e.g. mg/dL"
                            className="mt-1 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/15"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-sm font-medium text-slate-600">
                            Ref low
                          </label>
                          <input
                            type="text"
                            inputMode="decimal"
                            value={row.ref_low}
                            onChange={(event) =>
                              handleUpdateRow(
                                row.id,
                                'ref_low',
                                event.target.value
                              )
                            }
                            placeholder="—"
                            className="mt-1 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-base text-slate-900 tabular-nums focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/15"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-600">
                            Ref high
                          </label>
                          <input
                            type="text"
                            inputMode="decimal"
                            value={row.ref_high}
                            onChange={(event) =>
                              handleUpdateRow(
                                row.id,
                                'ref_high',
                                event.target.value
                              )
                            }
                            placeholder="—"
                            className="mt-1 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-base text-slate-900 tabular-nums focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/15"
                          />
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          {/* Editable Culture Section (only if extracted) */}
          {culture && (
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white text-slate-900">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4 sm:px-6">
                <h2 className="text-lg font-semibold text-slate-900">
                  Extracted culture details
                </h2>
                <button
                  type="button"
                  onClick={() => setCulture(null)}
                  className="min-h-[44px] rounded-lg px-3 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                >
                  Remove culture section
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-3 sm:p-6">
                <div>
                  <label className="block text-sm font-medium text-slate-600">
                    Specimen
                  </label>
                  <input
                    type="text"
                    value={culture.specimen}
                    onChange={(event) =>
                      setCulture({ ...culture, specimen: event.target.value })
                    }
                    placeholder="e.g. Urine"
                    className="mt-1 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/15"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600">
                    Organism (blank = No growth)
                  </label>
                  <input
                    type="text"
                    value={culture.organism}
                    onChange={(event) =>
                      setCulture({ ...culture, organism: event.target.value })
                    }
                    placeholder="No growth"
                    className="mt-1 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/15"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600">
                    Colony count
                  </label>
                  <input
                    type="text"
                    value={culture.colony_count}
                    onChange={(event) =>
                      setCulture({
                        ...culture,
                        colony_count: event.target.value,
                      })
                    }
                    placeholder="e.g. >100,000 CFU/mL"
                    className="mt-1 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/15"
                  />
                </div>
              </div>

              <div className="border-t border-slate-200 px-5 py-4 sm:px-6">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-base font-semibold text-slate-900">
                    Antibiotic sensitivity (S / I / R)
                  </h3>
                  <button
                    type="button"
                    onClick={handleAddSensitivityRow}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-teal-700 bg-white px-3.5 py-2 text-sm font-semibold text-teal-800 hover:bg-teal-50/70"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    <span>Add antibiotic</span>
                  </button>
                </div>

                {culture.sensitivity.length > 0 && (
                  <div className="mt-4 space-y-3">
                    {culture.sensitivity.map((entry) => (
                      <div
                        key={entry.id}
                        className="flex flex-wrap items-center gap-3"
                      >
                        <input
                          type="text"
                          value={entry.antibiotic}
                          onChange={(event) =>
                            handleUpdateSensitivity(
                              entry.id,
                              'antibiotic',
                              event.target.value
                            )
                          }
                          placeholder="Antibiotic name"
                          aria-label="Antibiotic name"
                          className="min-h-[44px] flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/15"
                        />
                        <select
                          value={entry.result}
                          onChange={(event) =>
                            handleUpdateSensitivity(
                              entry.id,
                              'result',
                              event.target.value
                            )
                          }
                          aria-label="Sensitivity result"
                          className="min-h-[44px] rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-base text-slate-900 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/15"
                        >
                          <option value="S">S (Susceptible)</option>
                          <option value="I">I (Intermediate)</option>
                          <option value="R">R (Resistant)</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => handleDeleteSensitivityRow(entry.id)}
                          aria-label={`Delete ${entry.antibiotic || 'antibiotic'}`}
                          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Confirm & Check Action Bar */}
          <div className="flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleConfirm}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#2EC4B6] px-6 py-3 text-base font-semibold text-[#07131C] transition-colors duration-150 hover:bg-[#45D9CC] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EC4B6] whitespace-nowrap sm:w-auto"
              >
                <Check className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Confirm and check</span>
              </button>

              <button
                type="button"
                onClick={handleScanAnother}
                className="min-h-[48px] w-full rounded-lg border border-white/15 bg-white/5 px-5 py-3 text-base font-medium text-[#CFE0EE] transition-colors hover:border-white/30 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EC4B6] whitespace-nowrap sm:w-auto"
              >
                Scan another photo
              </button>
            </div>

            <button
              type="button"
              onClick={onCancel}
              className="min-h-[44px] rounded-lg px-4 py-2 text-base font-medium text-[#9BB0C4] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EC4B6] whitespace-nowrap"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
