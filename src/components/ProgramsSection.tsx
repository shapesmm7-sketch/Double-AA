import {useState} from 'react';
import {NURSERY_CLASSES, PRIMARY_CLASSES, SCHOOL_IMAGES, STUDENT_SUPPORT} from '../data/schoolData';
import {SafeImage} from './SafeImage';

type ProgramTab = 'nursery' | 'primary' | 'support';

export function ProgramsSection() {
  const [activeTab, setActiveTab] = useState<ProgramTab>('nursery');

  return (
    <section id="programs" className="py-16 lg:py-20 bg-white border-b border-[#14532D]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium text-[#54685C] mb-2">
              Academic Curriculum · Uganda Ministry of Education Aligned
            </p>
            <h2
              className="font-display font-semibold text-[#132018] tracking-tight"
              style={{fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance'}}
            >
              Nursery (K1–K3) &amp; Primary (P.1–P.7)
            </h2>
          </div>

          {/* Interactive Segmented Tab Selector */}
          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F1F5F2] rounded-lg border border-[#14532D]/10 self-start lg:self-auto"
            role="tablist"
            aria-label="Academic program sections"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'nursery'}
              onClick={() => setActiveTab('nursery')}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'nursery'
                  ? 'bg-white text-[#14532D] shadow-sm'
                  : 'text-[#4A5E52] hover:text-[#132018]'
              }`}
            >
              Nursery (K1 – K3)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'primary'}
              onClick={() => setActiveTab('primary')}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'primary'
                  ? 'bg-white text-[#14532D] shadow-sm'
                  : 'text-[#4A5E52] hover:text-[#132018]'
              }`}
            >
              Primary (P.1 – P.7)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'support'}
              onClick={() => setActiveTab('support')}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'support'
                  ? 'bg-white text-[#14532D] shadow-sm'
                  : 'text-[#4A5E52] hover:text-[#132018]'
              }`}
            >
              Transport &amp; Welfare
            </button>
          </div>
        </div>

        {activeTab === 'nursery' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-4 rounded-xl overflow-hidden border border-[#14532D]/10 bg-[#F1F5F2] flex flex-col">
              <div className="h-56 sm:h-64">
                <SafeImage
                  src={SCHOOL_IMAGES.nursery}
                  alt="Nursery section learners inside Double AA City classroom"
                  fallbackLabel="Nursery Classroom K1–K3"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium text-[#54685C] mb-1">Early Childhood Development</p>
                  <h3 className="font-display text-xl font-semibold text-[#132018] mb-2">
                    Gentle Start, Confident Readers
                  </h3>
                  <p className="text-sm text-[#3A4D42] leading-relaxed">
                    Our Nursery Section nurtures children ages 3 to 6 through phonics, guided play, songs, hygiene habits, and warm teacher attention.
                  </p>
                </div>
                <p className="text-xs font-mono text-[#14532D] mt-4 pt-3 border-t border-[#14532D]/10">
                  Classes: K1 · K2 · K3
                </p>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 gap-4">
              {NURSERY_CLASSES.map((cls) => (
                <div
                  key={cls.code}
                  className="bg-[#FAFBF9] border border-[#14532D]/10 rounded-xl p-6 flex flex-col sm:flex-row sm:items-start gap-5"
                >
                  <div className="sm:w-28 shrink-0">
                    <span className="font-mono text-2xl font-semibold text-[#14532D] tabular-nums">
                      {cls.code}
                    </span>
                    <p className="text-xs text-[#54685C] mt-1">{cls.ageRange}</p>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-base font-semibold text-[#132018] mb-1.5">{cls.name}</h4>
                    <p className="text-sm text-[#3A4D42] leading-relaxed mb-3">{cls.focus}</p>
                    <p className="text-xs text-[#4A5E52]">
                      <span className="font-semibold text-[#14532D]">Learning areas:</span>{' '}
                      {cls.subjects.join(' · ')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'primary' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-4 rounded-xl overflow-hidden border border-[#14532D]/10 bg-[#F1F5F2] flex flex-col">
              <div className="h-56 sm:h-64">
                <SafeImage
                  src={SCHOOL_IMAGES.primary}
                  alt="Primary section pupils writing attentively in class at Double AA City School"
                  fallbackLabel="Primary Classroom P.1–P.7"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium text-[#54685C] mb-1">Uganda National Primary Curriculum</p>
                  <h3 className="font-display text-xl font-semibold text-[#132018] mb-2">
                    Academic Rigour from P.1 to P.7
                  </h3>
                  <p className="text-sm text-[#3A4D42] leading-relaxed">
                    Lower Primary strengthens literacy and numeracy before transitioning into full subject mastery, weekly tests, and structured PLE preparation through Primary Seven.
                  </p>
                </div>
                <p className="text-xs font-mono text-[#14532D] mt-4 pt-3 border-t border-[#14532D]/10">
                  Classes: P.1 · P.2 · P.3 · P.4 · P.5 · P.6 · P.7
                </p>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 gap-4">
              {PRIMARY_CLASSES.map((cls) => (
                <div
                  key={cls.code}
                  className="bg-[#FAFBF9] border border-[#14532D]/10 rounded-xl p-6 flex flex-col sm:flex-row sm:items-start gap-5"
                >
                  <div className="sm:w-28 shrink-0">
                    <span className="font-mono text-xl font-semibold text-[#14532D] tabular-nums">
                      {cls.code}
                    </span>
                    <p className="text-xs text-[#54685C] mt-1">{cls.ageRange}</p>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-base font-semibold text-[#132018] mb-1.5">{cls.name}</h4>
                    <p className="text-sm text-[#3A4D42] leading-relaxed mb-3">{cls.focus}</p>
                    <p className="text-xs text-[#4A5E52]">
                      <span className="font-semibold text-[#14532D]">Core subjects:</span>{' '}
                      {cls.subjects.join(' · ')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'support' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 rounded-xl overflow-hidden border border-[#14532D]/10 bg-[#F1F5F2] flex flex-col">
              <div className="h-60 sm:h-72">
                <SafeImage
                  src={SCHOOL_IMAGES.shuttle}
                  alt="Double AA City Nursery and Primary School white and blue shuttle van"
                  fallbackLabel="School Shuttle Van"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="p-6">
                <p className="text-xs font-medium text-[#54685C] mb-1">Day &amp; Boarding Support</p>
                <h3 className="font-display text-xl font-semibold text-[#132018] mb-2">
                  Shuttle Transport &amp; Boarding Care
                </h3>
                <p className="text-sm text-[#3A4D42] leading-relaxed">
                  Our branded shuttle serves Day scholars across Layibi and Gulu City to our campus on the Gulu–Kampala Highway (opposite Lubaga Kica Tree Nursery Bed, near Petrocity), while our Boarding section provides structured residential care.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 gap-4">
              {STUDENT_SUPPORT.map((item) => (
                <div
                  key={item.title}
                  className="bg-[#FAFBF9] border border-[#14532D]/10 rounded-xl p-6"
                >
                  <h4 className="text-base font-semibold text-[#132018] mb-1.5">{item.title}</h4>
                  <p className="text-sm text-[#3A4D42] leading-relaxed mb-3">{item.description}</p>
                  <p className="text-xs text-[#4A5E52]">
                    <span className="font-semibold text-[#14532D]">Included:</span>{' '}
                    {item.highlights.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
