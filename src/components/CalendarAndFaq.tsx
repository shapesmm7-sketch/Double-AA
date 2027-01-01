import {useState} from 'react';
import {ChevronDown} from 'lucide-react';
import {FAQ_ITEMS} from '../data/schoolData';

export function CalendarAndFaq() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-16 lg:py-20 bg-[#FAFBF9] border-b border-[#14532D]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Column: Heading */}
        <div className="lg:col-span-4">
          <p className="text-xs font-medium text-[#54685C] mb-2">Parent Information</p>
          <h2
            className="font-display font-semibold text-[#132018] tracking-tight mb-3"
            style={{fontSize: 'clamp(1.6rem, 2.5vw, 2.2rem)', textWrap: 'balance'}}
          >
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-[#3A4D42] leading-relaxed">
            Quick answers on Day &amp; Boarding registration, our Layibi Division campus location, school shuttle transport, and fee instalments.
          </p>
        </div>

        {/* Right Column: Parent Questions (Accordion) */}
        <div className="lg:col-span-8">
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
