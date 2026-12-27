import {useState} from 'react';
import {ChevronDown} from 'lucide-react';
import {DAILY_ROUTINE, FAQ_ITEMS, TERM_CALENDAR_2026} from '../data/schoolData';

export function CalendarAndFaq() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <section id="calendar" className="py-16 lg:py-20 bg-[#FAFBF9] border-b border-[#14532D]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Column: 2026 Term Calendar + Daily Routine */}
        <div className="lg:col-span-6 space-y-10">
          <div>
            <p className="text-xs font-medium text-[#54685C] mb-2">
              Academic Schedule · 2026
            </p>
            <h2
              className="font-display font-semibold text-[#132018] tracking-tight mb-6"
              style={{fontSize: 'clamp(1.6rem, 2.5vw, 2.2rem)', textWrap: 'balance'}}
            >
              2026 Term Calendar &amp; Daily Routine
            </h2>

            <div className="space-y-4">
              {TERM_CALENDAR_2026.map((item) => (
                <div
                  key={item.term}
                  className="bg-white border border-[#14532D]/10 rounded-xl p-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                    <h3 className="text-sm font-semibold text-[#14532D]">{item.term}</h3>
                    <span className="font-mono text-xs text-[#54685C] tabular-nums">
                      {item.period}
                    </span>
                  </div>
                  <p className="text-sm text-[#3A4D42] leading-relaxed">{item.highlights}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-[#14532D]/10 rounded-xl p-6">
            <h3 className="text-base font-semibold text-[#132018] mb-4">
              Typical School Day (Monday – Friday)
            </h3>
            <dl className="divide-y divide-[#14532D]/10 text-sm">
              {DAILY_ROUTINE.map((slot) => (
                <div key={slot.time} className="py-2.5 flex flex-col sm:flex-row sm:gap-4">
                  <dt className="font-mono text-xs font-medium text-[#14532D] sm:w-32 shrink-0 tabular-nums pt-0.5">
                    {slot.time}
                  </dt>
                  <dd className="text-[#3A4D42]">{slot.activity}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Right Column: Parent Questions (Accordion) */}
        <div className="lg:col-span-6">
          <p className="text-xs font-medium text-[#54685C] mb-2">Parent Information</p>
          <h2
            className="font-display font-semibold text-[#132018] tracking-tight mb-6"
            style={{fontSize: 'clamp(1.6rem, 2.5vw, 2.2rem)', textWrap: 'balance'}}
          >
            Frequently Asked Questions
          </h2>

          <div className="divide-y divide-[#14532D]/10 border border-[#14532D]/10 rounded-xl bg-white overflow-hidden">
            {FAQ_ITEMS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#FAFBF9] transition-colors cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-semibold text-[#132018]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#14532D] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-[#3A4D42] leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
