import {
  Activity,
  ArrowRight,
  BookOpen,
  Camera,
  Check,
  FileText,
  FlaskConical,
  ShieldCheck,
  Volume2,
} from 'lucide-react';
import {
  EcgLineSvg,
  HeroFloatingMoleculesOverlay,
  HeroSampleResultCard,
  MoleculeNetworkSvg,
  PetriDishSvg,
  TestTubesSvg,
} from './LabMotifs';

interface LandingPageProps {
  onTrySampleReport: () => void;
  onOpenScan: () => void;
  onOpenReports: () => void;
  onOpenWhichTests: () => void;
}

const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    title: 'Upload or scan',
    description:
      'Upload a structured JSON file of fictional reports or scan a photo of a printed report — you verify and edit every extracted row first.',
  },
  {
    number: '02',
    title: 'Code checks every value against the printed range',
    description:
      'Pure deterministic rules catch missing values, unit mismatches, out-of-range markers, culture resistance, and critical limits before any AI runs.',
  },
  {
    number: '03',
    title: 'AI explains it in your language, with questions for your doctor',
    description:
      'Receive a calm, plain-language summary in English, Hindi, or Marathi — plus three focused questions ready for your next consultation.',
  },
];

const FEATURE_CARDS = [
  {
    icon: Activity,
    title: 'Critical value alerts',
    description:
      'Highlights urgent findings first with deterministic limit checks and clear, code-written reasons.',
  },
  {
    icon: Camera,
    title: 'Photo scan',
    description:
      'Extract test rows from a printed lab report photo in memory, review every cell, then run checks — the image is never saved.',
  },
  {
    icon: BookOpen,
    title: 'What is this test?',
    description:
      'Built-in trilingual guides for 21 common lab markers with MedlinePlus links and automatic context under abnormal rows.',
  },
  {
    icon: FileText,
    title: 'Doctor visit sheet',
    description:
      'One-page A4 print summary and plain-text WhatsApp copy showing only flagged values, culture resistance, and doctor questions.',
  },
  {
    icon: Volume2,
    title: 'Listen in Hindi/Marathi',
    description:
      'Read explanations and urgent alerts aloud using the browser’s built-in speech engine with pause, stop, and speed controls.',
  },
  {
    icon: FlaskConical,
    title: 'Culture & sensitivity reports',
    description:
      'Displays specimen, organism or “No growth”, colony count, and full S / I / R antibiotic sensitivity tables clearly.',
  },
];

const SAFETY_PRINCIPLES = [
  {
    title: 'Code decides, AI only explains',
    detail:
      'Every status, range comparison, unit check, and urgency level is computed strictly by auditable TypeScript rules.',
  },
  {
    title: 'No diagnosis or medicine advice',
    detail:
      'LabLens never names a disease you have and never suggests medicines, doses, antibiotics, or home remedies.',
  },
  {
    title: 'Emergency symptoms go straight to 108/112',
    detail:
      'Red-flag symptoms in English, Hindi, or Marathi trigger an immediate 108/112 alert (and Tele-MANAS 14416) before any AI call.',
  },
  {
    title: 'Photos are not saved',
    detail:
      'Scanned report images stay in memory solely to read printed test rows and are never written to disk or stored.',
  },
  {
    title: 'Fictional demo data only',
    detail:
      'Built strictly as an educational portfolio demonstration — never upload real patient reports or personal health identifiers.',
  },
];

export function LandingPage({
  onTrySampleReport,
  onOpenScan,
  onOpenReports,
  onOpenWhichTests,
}: LandingPageProps) {
  return (
    <div className="space-y-16 pb-8 sm:space-y-24">
      <div>
        {/* 1. Hero Section with hero-capsule.jpg background + left dark navy gradient + floating SVG molecules */}
        <section
          aria-labelledby="landing-hero-heading"
          className="relative overflow-hidden rounded-3xl border border-white/12 bg-[#0B1620] px-6 py-10 shadow-2xl shadow-black/40 sm:px-10 sm:py-14 lg:min-h-[540px] lg:px-12 lg:py-16"
        >
          {/* Hero background image: centered capsule on phones, gently right-aligned on desktop so headline stays clear */}
          <img
            src="/images/hero-capsule.jpg"
            alt="Glowing translucent glass laboratory capsule filled with cyan micro-bubbles resting on a dark pedestal inside a modern night pathology laboratory"
            fetchPriority="high"
            className="pointer-events-none absolute inset-y-0 right-0 h-full w-full object-cover object-[50%_46%] lg:w-[84%] lg:object-[50%_48%]"
          />

          {/* Dark navy gradient overlay from the left so headline and controls remain effortlessly readable */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B1620]/82 via-[#0B1620]/62 to-[#0B1620]/86 lg:bg-gradient-to-r lg:from-[#0B1620] lg:via-[#0B1620]/80 lg:to-[#0B1620]/20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden bg-gradient-to-t from-[#0B1620]/70 via-transparent to-[#0B1620]/35 lg:block"
          />

          {/* Floating thin glowing SVG molecule networks on top of the image */}
          <HeroFloatingMoleculesOverlay />

          <div className="relative z-20 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="space-y-7 lg:col-span-7">
              <div className="space-y-5">
                <p className="font-mono text-xs font-medium tracking-wider text-[#2EC4B6] sm:text-sm">
                  Precision lab report explainer · English · हिंदी · मराठी
                </p>

                <h1
                  id="landing-hero-heading"
                  className="font-serif text-4xl font-medium leading-[1.08] tracking-tight text-[#F3F8FC] sm:text-5xl lg:text-[3.5rem]"
                >
                  Understand your lab report in minutes
                </h1>

                <p className="max-w-xl text-base leading-relaxed text-[#D4E2EE] sm:text-lg">
                  LabLens checks every value against your lab&apos;s own range and
                  explains it in English, Hindi or Marathi — without replacing your
                  doctor.
                </p>
              </div>

              <div className="flex flex-col gap-3.5 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
                <button
                  type="button"
                  onClick={onTrySampleReport}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#2EC4B6] px-6 py-3 text-base font-semibold text-[#07131C] transition-colors duration-150 hover:bg-[#45D9CC] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EC4B6] whitespace-nowrap"
                >
                  <span>Try a sample report</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onOpenScan}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#2EC4B6]/50 bg-[#0B1620]/75 px-6 py-3 text-base font-semibold text-[#EFF5FA] backdrop-blur-md transition-colors duration-150 hover:border-[#2EC4B6] hover:bg-[#152D42] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EC4B6] whitespace-nowrap"
                >
                  <Camera className="h-4 w-4 shrink-0 text-[#2EC4B6]" aria-hidden="true" />
                  <span>Scan a report photo</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-sm text-[#B6C7D6]">
                <button
                  type="button"
                  onClick={onOpenReports}
                  className="min-h-[40px] font-medium text-[#E0EDF7] underline-offset-4 transition-colors hover:text-[#2EC4B6] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EC4B6]"
                >
                  Open uploaded reports
                </button>
                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>
                <button
                  type="button"
                  onClick={onOpenWhichTests}
                  className="min-h-[40px] font-medium text-[#E0EDF7] underline-offset-4 transition-colors hover:text-[#2EC4B6] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EC4B6]"
                >
                  Which tests might help?
                </button>
              </div>
            </div>

            {/* Floating glass sample result card anchored cleanly on the right so the glowing capsule stays unobstructed */}
            <div className="flex justify-start pt-4 sm:justify-end lg:col-span-5 lg:self-end lg:pt-36">
              <HeroSampleResultCard />
            </div>
          </div>
        </section>

        {/* Subtle ECG pulse separator — compact spacing (~half previous gap) */}
        <div className="my-5 w-full overflow-hidden sm:my-7">
          <EcgLineSvg className="mx-auto h-9 w-full max-w-4xl" />
        </div>

        {/* 2. How It Works — darkened & slightly blurred devices.jpg with 3 glass cards on top */}
        <section
          aria-labelledby="how-it-works-heading"
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0B1620] px-5 py-10 sm:px-8 sm:py-12"
        >
          <img
            src="/images/devices.jpg"
            alt="Digital blood pressure monitor, teal stethoscope, and blood glucose meter arranged on a dark stone clinical surface"
            loading="lazy"
            className="pointer-events-none absolute inset-0 h-full w-full scale-105 object-cover object-[64%_48%] blur-[2.5px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B1620]/82 via-[#0B1620]/74 to-[#0B1620]/84"
          />

          <div className="relative z-10 space-y-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="space-y-2">
                <h2
                  id="how-it-works-heading"
                  className="font-serif text-3xl font-medium tracking-tight text-[#F3F8FC] sm:text-4xl"
                >
                  How it works
                </h2>
                <p className="max-w-2xl text-base text-[#C4D5E3]">
                  Structured verification first, calm human-readable explanation
                  second.
                </p>
              </div>
              <MoleculeNetworkSvg className="hidden h-14 w-24 shrink-0 opacity-75 sm:block" />
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {HOW_IT_WORKS_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="lab-glass flex flex-col justify-between rounded-2xl p-6 sm:p-7"
                >
                  <div>
                    <span className="font-mono text-sm font-semibold text-[#2EC4B6] tabular-nums">
                      {step.number}
                    </span>
                    <h3 className="mt-3 text-lg font-semibold leading-snug text-[#F3F8FC]">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#C4D5E3] sm:text-base">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* 3. Features Grid (6 Cards with Line Icons) */}
      <section aria-labelledby="features-heading" className="space-y-8">
        <div className="space-y-2">
          <h2
            id="features-heading"
            className="font-serif text-3xl font-medium tracking-tight text-[#F3F8FC] sm:text-4xl"
          >
            Built for clarity at every step
          </h2>
          <p className="max-w-2xl text-base text-[#9BB0C4]">
            From quantitative blood panels to microbiology sensitivity tables,
            designed to prepare you for a better conversation with your doctor.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURE_CARDS.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="lab-glass-subtle rounded-2xl p-6 transition-colors duration-150 hover:border-[#2EC4B6]/35"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#2EC4B6]/25 bg-[#2EC4B6]/10 text-[#2EC4B6]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[#F3F8FC]">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#B6C7D6] sm:text-base">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Safe by Design — lab.jpg background with ~70% deep navy overlay */}
      <section
        aria-labelledby="safe-by-design-heading"
        className="relative overflow-hidden rounded-2xl border border-[#2EC4B6]/30 bg-[#0B1620] p-6 sm:p-10"
      >
        <img
          src="/images/lab.jpg"
          alt="Clinical pathology laboratory workbench featuring a microscope, test tube rack, and precision pipette dispensing blue fluid into a petri dish"
          loading="lazy"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[35%_55%] sm:object-[42%_52%]"
        />
        {/* ~70% deep navy overlay so text stays crisp while the lab bench remains visible */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#0B1620]/70"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B1620]/25 via-transparent to-[#0B1620]/20"
        />

        <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="space-y-4 lg:col-span-5">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#2EC4B6]">
              <ShieldCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Clinical guardrails in code</span>
            </div>

            <h2
              id="safe-by-design-heading"
              className="font-serif text-3xl font-medium tracking-tight text-[#F3F8FC] sm:text-4xl"
            >
              Safe by design
            </h2>

            <p className="text-base leading-relaxed text-[#D8E6F2]">
              Medical boundaries are enforced in deterministic code before any
              language model is ever invoked.
            </p>

            {/* Thin glowing lab glassware motifs */}
            <div className="flex items-center gap-6 pt-3 opacity-90">
              <TestTubesSvg className="h-20 w-24" />
              <PetriDishSvg className="h-20 w-24" />
            </div>
          </div>

          <ul className="space-y-4 lg:col-span-7">
            {SAFETY_PRINCIPLES.map((item) => (
              <li
                key={item.title}
                className="flex items-start gap-3.5 rounded-xl border border-white/12 bg-[#0B1620]/68 px-4 py-3.5 backdrop-blur-md"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#2EC4B6]/45 bg-[#2EC4B6]/15 text-[#2EC4B6]">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-[#F3F8FC]">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-sm leading-relaxed text-[#C9D8E6]">
                    {item.detail}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. Language Chips Strip */}
      <section
        aria-label="Supported languages"
        className="flex flex-col items-center justify-center gap-4 border-y border-white/10 py-10 text-center"
      >
        <p className="text-sm font-medium text-[#9BB0C4]">
          Read and listen to report explanations and test guides in three
          languages
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          {['English', 'हिंदी', 'मराठी'].map((label) => (
            <span
              key={label}
              className="inline-flex min-h-[40px] items-center rounded-full border border-[#2EC4B6]/35 bg-[#102233]/80 px-5 py-1.5 text-base font-medium text-[#E8F4F8]"
            >
              {label}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
