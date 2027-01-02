import {SCHOOL_INFO} from '../data/schoolData';
import {SchoolCrest} from './SchoolCrest';

export function Footer() {
  return (
    <footer className="bg-[#0F3B20] text-white/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/15">
          <div className="md:col-span-5 flex items-start gap-4">
            <SchoolCrest className="w-14 h-14 shrink-0" />
            <div>
              <p className="font-display text-lg font-semibold text-white">
                {SCHOOL_INFO.fullName}
              </p>
              <p className="text-xs text-[#FEF08A] mt-0.5">Motto: “{SCHOOL_INFO.motto}”</p>
              <p className="text-sm text-white/75 mt-3 leading-relaxed max-w-sm">
                A Day and Boarding Nursery (K1–K3) and Primary (P.1–P.7) school providing affordable, quality education and skills development in Layibi Division, Gulu City.
              </p>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold text-white/60 mb-3">Quick Links</p>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#programs" className="hover:text-white hover:underline underline-offset-4">
                  Nursery &amp; Primary Programs
                </a>
              </li>
              <li>
                <a href="#admissions" className="hover:text-white hover:underline underline-offset-4">
                  Admissions &amp; Fees
                </a>
              </li>
              <li>
                <a href="#campus-life" className="hover:text-white hover:underline underline-offset-4">
                  Campus Gallery &amp; Shuttle
                </a>
              </li>
              <li>
                <a href="#mdd" className="hover:text-white hover:underline underline-offset-4">
                  Music, Dance &amp; Drama (MDD)
                </a>
              </li>
              <li>
                <a href="#creative-wear" className="hover:text-white hover:underline underline-offset-4">
                  Creative Wear Showcase
                </a>
              </li>
              <li>
                <a href="#sports" className="hover:text-white hover:underline underline-offset-4">
                  Games &amp; Sports
                </a>
              </li>
              <li>
                <a href="#outing-shopping" className="hover:text-white hover:underline underline-offset-4">
                  Outing &amp; Shopping
                </a>
              </li>
              <li>
                <a href="#graduation" className="hover:text-white hover:underline underline-offset-4">
                  Top Class Graduation
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white hover:underline underline-offset-4">
                  Frequently Asked Questions
                </a>
              </li>
              <li>
                <a href="#register" className="hover:text-white hover:underline underline-offset-4">
                  Register Online
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold text-white/60 mb-3">Campus &amp; Enquiries</p>
            <p className="text-sm text-white">{SCHOOL_INFO.addressLine1}</p>
            <p className="text-sm text-white/80 mb-3">{SCHOOL_INFO.addressLine2}</p>
            <div className="space-y-1 font-mono text-sm tabular-nums">
              {SCHOOL_INFO.phones.map((phone) => (
                <p key={phone.display}>
                  <a href={phone.href} className="text-[#FEF08A] hover:underline">
                    {phone.display}
                  </a>
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/65">
          <p>© {new Date().getFullYear()} {SCHOOL_INFO.fullName}. All rights reserved.</p>
          <p>Day &amp; Boarding · Nursery (K1–K3) · Primary (P.1–P.7) · Layibi Division, Gulu City</p>
        </div>
      </div>
    </footer>
  );
}
