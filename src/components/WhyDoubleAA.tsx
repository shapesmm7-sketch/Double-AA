import {CORE_FEATURES, MISSION_VISION, SCHOOL_INFO} from '../data/schoolData';

export function WhyDoubleAA() {
  return (
    <section className="py-16 lg:py-20 bg-[#FAFBF9] border-b border-[#14532D]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Lead & Mission/Vision Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 mb-6">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#54685C] mb-2">
              Why Families Choose Double AA City · Motto: “{SCHOOL_INFO.motto}”
            </p>
            <h2
              className="font-display font-semibold text-[#132018] tracking-tight leading-tight"
              style={{fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance'}}
            >
              Built on Care, Discipline, and Affordable Quality
            </h2>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-white border border-[#14532D]/10 rounded-xl p-6">
              <h3 className="text-sm font-semibold text-[#14532D] mb-2">School Vision</h3>
              <p className="text-sm text-[#3A4D42] leading-relaxed">{MISSION_VISION.vision}</p>
            </div>
            <div className="bg-white border border-[#14532D]/10 rounded-xl p-6">
              <h3 className="text-sm font-semibold text-[#14532D] mb-2">School Mission</h3>
              <p className="text-sm text-[#3A4D42] leading-relaxed">{MISSION_VISION.mission}</p>
            </div>
          </div>
        </div>

        {/* School Goals, Philosophy & Motto */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-14">
          <div className="lg:col-span-6 bg-white border border-[#14532D]/10 rounded-xl p-6">
            <h3 className="text-sm font-semibold text-[#14532D] mb-3">School Goals</h3>
            <ul className="space-y-2.5 text-sm text-[#3A4D42] leading-relaxed">
              {MISSION_VISION.goals.map((goal, idx) => (
                <li key={goal} className="flex items-start gap-3">
                  <span className="font-mono text-xs font-medium text-[#854D0E] mt-0.5 tabular-nums shrink-0">
                    0{idx + 1}.
                  </span>
                  <span>{goal}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 bg-white border border-[#14532D]/10 rounded-xl p-6 flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-semibold text-[#14532D] mb-2">School Philosophy</h3>
              <p className="text-sm text-[#3A4D42] leading-relaxed">{MISSION_VISION.philosophy}</p>
            </div>
          </div>

          <div className="lg:col-span-3 bg-[#14532D] text-white rounded-xl p-6 flex flex-col justify-between">
            <div>
              <h3 className="text-xs font-medium text-[#FEF08A] mb-2">School Motto</h3>
              <p className="font-display text-xl font-semibold leading-snug">
                “{MISSION_VISION.motto}”
              </p>
            </div>
          </div>
        </div>

        {/* 4 Core Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {CORE_FEATURES.map((feature) => (
            <article
              key={feature.index}
              className="bg-white border border-[#14532D]/10 rounded-xl p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <p className="font-mono text-xs font-medium text-[#854D0E] mb-2 tabular-nums">
                  {feature.index}. Core Feature
                </p>
                <h3 className="font-display text-xl font-semibold text-[#132018] mb-2.5">
                  {feature.title}
                </h3>
                <p className="text-sm text-[#3A4D42] leading-relaxed mb-4">
                  {feature.summary}
                </p>
              </div>
              <p className="text-xs font-medium text-[#14532D] pt-3 border-t border-[#14532D]/10">
                {feature.detail}
              </p>
            </article>
          ))}
        </div>

        {/* 4 Institutional Core Values Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-8 border-t border-[#14532D]/10">
          {MISSION_VISION.values.map((val) => (
            <div key={val.title}>
              <h4 className="text-sm font-semibold text-[#132018] mb-1.5">{val.title}</h4>
              <p className="text-sm text-[#4A5E52] leading-relaxed">{val.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
