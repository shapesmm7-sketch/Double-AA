import {ArrowRight} from 'lucide-react';
import {SCHOOL_IMAGES, SCHOOL_INFO} from '../data/schoolData';
import {SchoolCrest} from './SchoolCrest';
import {SafeImage} from './SafeImage';

interface HeroSectionProps {
  onRegisterClick: () => void;
}

export function HeroSection({onRegisterClick}: HeroSectionProps) {
  return (
    <section id="top" className="border-b border-[#14532D]/10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Crest, Identity, Headline, CTA */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <SchoolCrest className="w-16 h-16 shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-[#14532D]">
                    {SCHOOL_INFO.fullName}
                  </p>
                  <p className="text-xs text-[#4A5E52] mt-0.5">
                    Motto: “{SCHOOL_INFO.motto}” · Gulu City, Uganda
                  </p>
                </div>
              </div>

              <p className="text-xs font-medium tracking-wide text-[#854D0E] mb-3">
                Day &amp; Boarding · Nursery K1–K3 &amp; Primary P.1–P.7 · Registration in Progress
              </p>

              <h1
                className="font-display font-semibold text-[#132018] tracking-tight leading-[1.08] mb-5"
                style={{fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', textWrap: 'balance'}}
              >
                Strong Foundations for Every Child in Gulu City
              </h1>

              <p className="text-base sm:text-lg text-[#3A4D42] leading-relaxed max-w-xl mb-8">
                A welcoming, disciplined Day and Boarding Nursery and Primary school along the Gulu–Kampala Highway in Layibi Division, offering Nursery education (K1–K3) and Primary schooling (P.1–P.7) with affordable fees, dedicated teachers, and shuttle transport.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onRegisterClick}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#14532D] rounded-lg hover:bg-[#0F3F22] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
              >
                <span>Register Your Child</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Column: High-Resolution School Photo Collage */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-3 sm:gap-4 h-full min-h-[340px]">
            <div className="col-span-2 relative rounded-xl overflow-hidden border border-[#14532D]/10 min-h-[210px] sm:min-h-[250px] aspect-[16/9]">
              <SafeImage
                src={SCHOOL_IMAGES.assembly}
                alt="Double AA City Nursery and Primary School pupils standing in neat uniform lines at morning assembly"
                fallbackLabel="Morning Compound Assembly"
                className="w-full h-full object-cover object-[center_35%]"
                eager
              />
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
              <div className="absolute bottom-3 left-4 right-4 text-white">
                <p className="text-sm font-semibold">Morning Assembly · Layibi Campus</p>
                <p className="text-xs text-white/90">Pupils in checkered uniforms guided by dedicated teachers</p>
              </div>
            </div>

            <div className="relative rounded-xl overflow-hidden border border-[#14532D]/10 min-h-[140px] aspect-[16/10]">
              <SafeImage
                src={SCHOOL_IMAGES.nursery}
                alt="Nursery learners seated at classroom desks at Double AA City School"
                fallbackLabel="Nursery Classes K1–K3"
                className="w-full h-full object-cover object-center"
                eager
              />
              <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
              <p className="absolute bottom-2.5 left-3 right-3 text-xs font-semibold text-white">
                Nursery Section · K1–K3
              </p>
            </div>

            <div className="relative rounded-xl overflow-hidden border border-[#14532D]/10 min-h-[140px] aspect-[16/10]">
              <SafeImage
                src={SCHOOL_IMAGES.shuttle}
                alt="Double AA City Nursery and Primary School shuttle van"
                fallbackLabel="School Shuttle Van"
                className="w-full h-full object-cover object-center"
                eager
              />
              <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
              <p className="absolute bottom-2.5 left-3 right-3 text-xs font-semibold text-white">
                School Shuttle Transport
              </p>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Operational Strip Below Hero Split */}
        <div className="mt-10 pt-8 border-t border-[#14532D]/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-xs font-medium text-[#54685C] mb-1">School Sections</p>
            <p className="text-sm font-semibold text-[#132018]">
              Day &amp; Boarding · Nursery (K1 – K3) · Primary (P.1 – P.7)
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#54685C] mb-1">Campus Location</p>
            <p className="text-sm font-semibold text-[#132018]">
              Gulu–Kampala Hwy, Layibi Division · Opp. Lubaga Kica Tree Nursery Bed, near Petrocity
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#54685C] mb-1">Admissions</p>
            <p className="text-sm font-semibold text-[#14532D]">
              Registration Open · Day &amp; Boarding
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#54685C] mb-1">Admissions Desk</p>
            <p className="text-sm font-semibold text-[#132018] font-mono tabular-nums">
              {SCHOOL_INFO.phones.map((phone, idx) => (
                <span key={phone.display}>
                  {idx > 0 && ' / '}
                  <a href={phone.href} className="hover:text-[#14532D] underline-offset-2 hover:underline">
                    {phone.display}
                  </a>
                </span>
              ))}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
