import {useState} from 'react';
import {Check, ArrowRight} from 'lucide-react';
import {ADMISSION_STEPS, SCHOOL_INFO} from '../data/schoolData';

interface AdmissionsSectionProps {
  onSelectClassForRegister: (classCode: string) => void;
}

export function AdmissionsSection({onSelectClassForRegister}: AdmissionsSectionProps) {
  const [selectedSection, setSelectedSection] = useState<'nursery' | 'primary'>('nursery');
  const [includeMeals, setIncludeMeals] = useState(true);
  const [includeTransport, setIncludeTransport] = useState(false);

  const selectedClassOptions =
    selectedSection === 'nursery'
      ? ['K1 (Baby Class)', 'K2 (Middle Class)', 'K3 (Top Class)']
      : ['P.1', 'P.2', 'P.3', 'P.4', 'P.5', 'P.6', 'P.7'];

  const [chosenClass, setChosenClass] = useState('K1');

  const handleSectionSwitch = (section: 'nursery' | 'primary') => {
    setSelectedSection(section);
    setChosenClass(section === 'nursery' ? 'K1' : 'P.1');
  };

  return (
    <section id="admissions" className="py-16 lg:py-20 bg-[#FAFBF9] border-b border-[#14532D]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium text-[#854D0E] mb-2">
            2026 Academic Year · Hurry &amp; Register Now
          </p>
          <h2
            className="font-display font-semibold text-[#132018] tracking-tight mb-3"
            style={{fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance'}}
          >
            Admissions &amp; Affordable Fee Guide
          </h2>
          <p className="text-base text-[#3A4D42] leading-relaxed">
            Enrolment is currently open for both Nursery (K1–K3) and Primary (P.1–P.7). Follow four straightforward steps at our Layibi campus or reserve a placement slot online.
          </p>
        </div>

        {/* 4-Step Admission Process */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {ADMISSION_STEPS.map((item) => (
            <div key={item.step} className="bg-white border border-[#14532D]/10 rounded-xl p-6">
              <p className="font-mono text-xs font-medium text-[#14532D] mb-2 tabular-nums">
                Step {item.step}
              </p>
              <h3 className="text-base font-semibold text-[#132018] mb-2">{item.title}</h3>
              <p className="text-sm text-[#4A5E52] leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

        {/* Requirements + Interactive Enrolment Package Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Admission Requirements & Fee Policy */}
          <div className="lg:col-span-6 bg-white border border-[#14532D]/10 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-xl font-semibold text-[#132018] mb-4">
                What to Bring for Registration
              </h3>
              <ul className="space-y-3 text-sm text-[#3A4D42] mb-6">
                <li className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#14532D] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>Two recent passport-size photographs of the pupil.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#14532D] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>Copy of birth certificate or child health/immunisation card (Nursery K1–K3).</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#14532D] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>Previous school terminal report card for Primary transfers (P.2–P.7).</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#14532D] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>Parent or guardian national ID / active phone contact for emergency records.</span>
                </li>
              </ul>
            </div>

            <div className="pt-5 border-t border-[#14532D]/10">
              <p className="text-sm font-semibold text-[#14532D] mb-1">
                Affordable School Fees &amp; Instalment Policy
              </p>
              <p className="text-sm text-[#4A5E52] leading-relaxed">
                Double AA City maintains parent-friendly termly fees. Families may pay in structured instalments per term through the school bursar’s office in Layibi. Call{' '}
                <a href={SCHOOL_INFO.phones[0].href} className="font-mono text-[#132018] underline underline-offset-2">
                  +256 782 546 781
                </a>{' '}
                for the exact 2026 fee slip for your child’s class.
              </p>
            </div>
          </div>

          {/* Right: Interactive 2026 Placement & Support Selector */}
          <div className="lg:col-span-6 bg-[#14532D] text-white rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-[#FEF08A] mb-2">
                Prepare Your Child’s 2026 Enrolment Package
              </p>
              <h3 className="font-display text-2xl font-semibold mb-5">
                Select Section &amp; Support Options
              </h3>

              {/* Section Selector */}
              <div className="grid grid-cols-2 gap-2 p-1 bg-white/10 rounded-lg mb-5">
                <button
                  type="button"
                  onClick={() => handleSectionSwitch('nursery')}
                  className={`py-2.5 px-3 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    selectedSection === 'nursery'
                      ? 'bg-white text-[#14532D]'
                      : 'text-white/85 hover:text-white'
                  }`}
                >
                  Nursery (K1–K3)
                </button>
                <button
                  type="button"
                  onClick={() => handleSectionSwitch('primary')}
                  className={`py-2.5 px-3 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    selectedSection === 'primary'
                      ? 'bg-white text-[#14532D]'
                      : 'text-white/85 hover:text-white'
                  }`}
                >
                  Primary (P.1–P.7)
                </button>
              </div>

              {/* Class Level Picker */}
              <div className="mb-5">
                <p className="text-xs text-white/80 mb-2">Target Class for 2026:</p>
                <div className="flex flex-wrap gap-2">
                  {selectedClassOptions.map((cls) => {
                    const shortCode = cls.split(' ')[0];
                    const active = chosenClass === shortCode;
                    return (
                      <button
                        key={cls}
                        type="button"
                        onClick={() => setChosenClass(shortCode)}
                        className={`px-3.5 py-2 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                          active
                            ? 'bg-[#FACC15] text-[#132018] border-[#FACC15]'
                            : 'bg-transparent text-white border-white/25 hover:border-white/60'
                        }`}
                      >
                        {cls}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Add-on Toggles */}
              <div className="space-y-2.5 mb-6">
                <label className="flex items-center justify-between gap-4 p-3 rounded-lg bg-white/10 cursor-pointer">
                  <span className="text-sm font-medium">Mid-Morning Porridge &amp; Hot Lunch</span>
                  <input
                    type="checkbox"
                    checked={includeMeals}
                    onChange={(e) => setIncludeMeals(e.target.checked)}
                    className="w-4 h-4 accent-[#FACC15] cursor-pointer"
                  />
                </label>
                <label className="flex items-center justify-between gap-4 p-3 rounded-lg bg-white/10 cursor-pointer">
                  <span className="text-sm font-medium">School Shuttle Van Transport (Gulu / Layibi)</span>
                  <input
                    type="checkbox"
                    checked={includeTransport}
                    onChange={(e) => setIncludeTransport(e.target.checked)}
                    className="w-4 h-4 accent-[#FACC15] cursor-pointer"
                  />
                </label>
              </div>
            </div>

            <div className="pt-4 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-xs text-white/85">
                <p className="font-semibold text-white">
                  Selected: {chosenClass} ({selectedSection === 'nursery' ? 'Nursery' : 'Primary'})
                </p>
                <p>
                  {includeMeals ? 'Includes school meals' : 'Day tuition only'}
                  {includeTransport ? ' · Shuttle transport requested' : ''}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onSelectClassForRegister(chosenClass)}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#132018] bg-[#FACC15] rounded-lg hover:bg-[#EAB308] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Pre-Fill Enquiry</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
