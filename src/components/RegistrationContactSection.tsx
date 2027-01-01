import {useEffect, useState, type FormEvent} from 'react';
import {CheckCircle2, Clock, MapPin, MessageCircle, Phone} from 'lucide-react';
import {SCHOOL_INFO} from '../data/schoolData';

export interface SavedEnquiry {
  id: string;
  parentName: string;
  phone: string;
  pupilName: string;
  targetClass: string;
  attendanceMode: 'Day' | 'Boarding';
  needsTransport: boolean;
  notes: string;
  submittedAt: string;
}

interface RegistrationContactSectionProps {
  preselectedClass: string;
}

const STORAGE_KEY = 'double_aa_city_enquiries';

const CLASS_OPTIONS = ['K1', 'K2', 'K3', 'P.1', 'P.2', 'P.3', 'P.4', 'P.5', 'P.6', 'P.7'];

function buildWhatsAppUrl(record: SavedEnquiry): string {
  const lines = [
    `*Registration Enquiry — ${SCHOOL_INFO.fullName}*`,
    `Reference: ${record.id}`,
    `Parent / Guardian: ${record.parentName}`,
    `Phone: ${record.phone}`,
    `Pupil Name: ${record.pupilName}`,
    `Applying Class: ${record.targetClass}`,
    `Section: ${record.attendanceMode}`,
    `Shuttle Transport: ${record.needsTransport ? 'Requested' : 'Not requested'}`,
  ];

  if (record.notes) {
    lines.push(`Notes: ${record.notes}`);
  }

  return `https://wa.me/${SCHOOL_INFO.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function RegistrationContactSection({
  preselectedClass,
}: RegistrationContactSectionProps) {
  const [parentName, setParentName] = useState('');
  const [phone, setPhone] = useState('');
  const [pupilName, setPupilName] = useState('');
  const [targetClass, setTargetClass] = useState('K1');
  const [attendanceMode, setAttendanceMode] = useState<'Day' | 'Boarding'>('Day');
  const [needsTransport, setNeedsTransport] = useState(false);
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [latestSubmission, setLatestSubmission] = useState<SavedEnquiry | null>(null);
  const [savedList, setSavedList] = useState<SavedEnquiry[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedEnquiry[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (preselectedClass && CLASS_OPTIONS.includes(preselectedClass)) {
      setTargetClass(preselectedClass);
    }
  }, [preselectedClass]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanParent = parentName.trim();
    const cleanPhone = phone.trim();
    const cleanPupil = pupilName.trim();

    if (cleanParent.length < 2) {
      setErrorMsg('Please enter the parent or guardian full name.');
      return;
    }

    const digitsOnly = cleanPhone.replace(/\D/g, '');
    if (digitsOnly.length < 9) {
      setErrorMsg('Please enter a valid Uganda phone number (e.g. +256 753 029 948).');
      return;
    }

    if (cleanPupil.length < 2) {
      setErrorMsg('Please enter the pupil’s full name.');
      return;
    }

    const refCode = `DAA-${Math.floor(1000 + Math.random() * 9000)}`;
    const newRecord: SavedEnquiry = {
      id: refCode,
      parentName: cleanParent,
      phone: cleanPhone,
      pupilName: cleanPupil,
      targetClass,
      attendanceMode,
      needsTransport,
      notes: notes.trim(),
      submittedAt: new Date().toLocaleDateString('en-UG', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    const updated = [newRecord, ...savedList].slice(0, 5);
    setSavedList(updated);
    setLatestSubmission(newRecord);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore storage quota failures
    }

    const whatsappUrl = buildWhatsAppUrl(newRecord);
    const link = document.createElement('a');
    link.href = whatsappUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    link.remove();

    setParentName('');
    setPhone('');
    setPupilName('');
    setNotes('');
  };

  return (
    <section id="contact" className="py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        {/* Left Column: Location, Directions & Enquiries */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
          <div>
            <p className="text-xs font-medium text-[#854D0E] mb-2">
              Visit Our Campus · For Enquiries
            </p>
            <h2
              className="font-display font-semibold text-[#132018] tracking-tight mb-4"
              style={{fontSize: 'clamp(1.75rem, 3vw, 2.4rem)', textWrap: 'balance'}}
            >
              Find Us in Layibi, Gulu City
            </h2>
            <p className="text-sm text-[#3A4D42] leading-relaxed mb-8">
              Parents and guardians are warmly welcome to tour our classrooms and boarding facilities, meet our headteacher and teaching staff, and pick up registration forms in person.
            </p>

            <div className="space-y-5">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#14532D] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#132018]">Physical Address</p>
                  <p className="text-sm text-[#3A4D42]">{SCHOOL_INFO.addressLine1}</p>
                  <p className="text-sm font-medium text-[#14532D]">{SCHOOL_INFO.addressLine2}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#14532D] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#132018]">Admissions &amp; Enquiries</p>
                  <div className="flex flex-col gap-1 mt-1 font-mono text-sm tabular-nums">
                    {SCHOOL_INFO.phones.map((p) => (
                      <a
                        key={p.display}
                        href={p.href}
                        className="text-[#14532D] font-medium hover:underline underline-offset-2"
                      >
                        {p.display}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-[#14532D] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#132018]">Office &amp; Campus Hours</p>
                  <p className="text-sm text-[#3A4D42]">{SCHOOL_INFO.officeHours}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#FAFBF9] border border-[#14532D]/10 rounded-xl p-5">
            <p className="text-xs font-semibold text-[#14532D] mb-1.5">
              Directions Along Gulu–Kampala Highway
            </p>
            <p className="text-sm text-[#3A4D42] leading-relaxed">
              Find Double AA City Nursery and Primary School along the Gulu to Kampala Highway in Layibi Division, opposite Lubaga Kica Tree Nursery Bed, near Petrocity Petrol Station.
            </p>
          </div>
        </div>

        {/* Right Column: Online Registration Enquiry Form */}
        <div
          id="register"
          className="lg:col-span-7 bg-[#FAFBF9] border border-[#14532D]/15 rounded-xl p-6 sm:p-8"
        >
          <div className="mb-6">
            <p className="text-xs font-medium text-[#14532D] mb-1">
              Day &amp; Boarding · Nursery (K1–K3) &amp; Primary (P.1–P.7)
            </p>
            <h3 className="font-display text-2xl font-semibold text-[#132018]">
              Register Your Child / Request Fee Slip
            </h3>
          </div>

          {latestSubmission ? (
            <div className="bg-white border border-[#14532D]/20 rounded-xl p-6 space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#14532D] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h4 className="text-base font-semibold text-[#132018]">
                    Registration Request Saved
                  </h4>
                  <p className="text-sm text-[#3A4D42] mt-1">
                    Reference <span className="font-mono font-semibold text-[#14532D]">{latestSubmission.id}</span> has been recorded for{' '}
                    <span className="font-semibold">{latestSubmission.pupilName}</span> ({latestSubmission.targetClass} · {latestSubmission.attendanceMode}).
                  </p>
                </div>
              </div>

              <div className="bg-[#FAFBF9] border border-[#14532D]/10 rounded-lg p-4 text-sm text-[#3A4D42] space-y-1">
                <p>
                  <span className="font-medium text-[#132018]">Parent / Guardian:</span>{' '}
                  {latestSubmission.parentName} ({latestSubmission.phone})
                </p>
                <p>
                  <span className="font-medium text-[#132018]">Section:</span>{' '}
                  {latestSubmission.attendanceMode}
                </p>
                <p>
                  <span className="font-medium text-[#132018]">Shuttle Transport:</span>{' '}
                  {latestSubmission.needsTransport ? 'Requested' : 'Not requested'}
                </p>
                <p className="pt-2 text-xs text-[#4A5E52]">
                  Next step: Please visit our Layibi Division campus opposite Lubaga Kica Tree Nursery Bed near Petrocity Petrol Station, or call{' '}
                  {SCHOOL_INFO.phones.map((p, idx) => (
                    <span key={p.display}>
                      {idx > 0 && ' / '}
                      <a href={p.href} className="font-mono text-[#14532D] underline">
                        {p.display}
                      </a>
                    </span>
                  ))}{' '}
                  quoting reference <span className="font-mono">{latestSubmission.id}</span> to complete placement and collect your fee card.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={buildWhatsAppUrl(latestSubmission)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#14532D] rounded-lg hover:bg-[#0F3F22] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Open in WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => setLatestSubmission(null)}
                  className="px-4 py-2.5 text-sm font-semibold text-[#14532D] bg-[#F1F5F2] rounded-lg hover:bg-[#E4ECE6] transition-colors whitespace-nowrap cursor-pointer"
                >
                  Register Another Pupil
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {errorMsg && (
                <div
                  role="alert"
                  className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-sm text-red-900"
                >
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="parent-name" className="block text-xs font-semibold text-[#132018] mb-1.5">
                    Parent / Guardian Full Name
                  </label>
                  <input
                    id="parent-name"
                    type="text"
                    required
                    value={parentName}
                    onChange={(e) => setParentName(e.target.value)}
                    placeholder="e.g. Grace Auma"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#14532D]/20 rounded-lg focus:outline-2 focus:outline-[#14532D]"
                  />
                </div>

                <div>
                  <label htmlFor="parent-phone" className="block text-xs font-semibold text-[#132018] mb-1.5">
                    Phone Number (WhatsApp / Call)
                  </label>
                  <input
                    id="parent-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+256 7XX XXX XXX"
                    className="w-full px-3.5 py-2.5 text-sm font-mono bg-white border border-[#14532D]/20 rounded-lg focus:outline-2 focus:outline-[#14532D]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="pupil-name" className="block text-xs font-semibold text-[#132018] mb-1.5">
                    Pupil’s Full Name
                  </label>
                  <input
                    id="pupil-name"
                    type="text"
                    required
                    value={pupilName}
                    onChange={(e) => setPupilName(e.target.value)}
                    placeholder="e.g. Emmanuel Okello"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#14532D]/20 rounded-lg focus:outline-2 focus:outline-[#14532D]"
                  />
                </div>

                <div>
                  <label htmlFor="target-class" className="block text-xs font-semibold text-[#132018] mb-1.5">
                    Applying Class
                  </label>
                  <select
                    id="target-class"
                    value={targetClass}
                    onChange={(e) => setTargetClass(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#14532D]/20 rounded-lg focus:outline-2 focus:outline-[#14532D]"
                  >
                    <optgroup label="Nursery Section">
                      <option value="K1">K1 — Baby Class</option>
                      <option value="K2">K2 — Middle Class</option>
                      <option value="K3">K3 — Top Class</option>
                    </optgroup>
                    <optgroup label="Primary Section">
                      <option value="P.1">P.1 — Primary One</option>
                      <option value="P.2">P.2 — Primary Two</option>
                      <option value="P.3">P.3 — Primary Three</option>
                      <option value="P.4">P.4 — Primary Four</option>
                      <option value="P.5">P.5 — Primary Five</option>
                      <option value="P.6">P.6 — Primary Six</option>
                      <option value="P.7">P.7 — Primary Seven</option>
                    </optgroup>
                  </select>
                </div>
              </div>

              <div>
                <p className="block text-xs font-semibold text-[#132018] mb-1.5">
                  Attendance Option (Day / Boarding)
                </p>
                <div className="grid grid-cols-2 gap-2 p-1 bg-white border border-[#14532D]/20 rounded-lg">
                  {(['Day', 'Boarding'] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setAttendanceMode(mode)}
                      className={`py-2 px-3 text-xs sm:text-sm font-semibold rounded-md transition-colors cursor-pointer ${
                        attendanceMode === mode
                          ? 'bg-[#14532D] text-white'
                          : 'text-[#3A4D42] hover:bg-[#F1F5F2]'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>

              <label className="flex items-center gap-3 p-3.5 bg-white border border-[#14532D]/15 rounded-lg cursor-pointer">
                <input
                  type="checkbox"
                  checked={needsTransport}
                  onChange={(e) => setNeedsTransport(e.target.checked)}
                  className="w-4 h-4 accent-[#14532D] cursor-pointer"
                />
                <span className="text-sm text-[#3A4D42]">
                  I would like to enquire about the Double AA City School Shuttle Van routes
                </span>
              </label>

              <div>
                <label htmlFor="enquiry-notes" className="block text-xs font-semibold text-[#132018] mb-1.5">
                  Questions or Child Notes (Optional)
                </label>
                <textarea
                  id="enquiry-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Preferred visit day, pickup area in Gulu City, or previous school details..."
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#14532D]/20 rounded-lg focus:outline-2 focus:outline-[#14532D]"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#14532D] rounded-lg hover:bg-[#0F3F22] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Submit Registration Enquiry</span>
                </button>
                <p className="text-xs text-[#54685C]">
                  Or call directly:{' '}
                  {SCHOOL_INFO.phones.map((p, idx) => (
                    <span key={p.display}>
                      {idx > 0 && ' / '}
                      <a href={p.href} className="font-mono text-[#14532D] hover:underline">
                        {p.display}
                      </a>
                    </span>
                  ))}
                </p>
              </div>
            </form>
          )}

          {savedList.length > 0 && !latestSubmission && (
            <div className="mt-6 pt-5 border-t border-[#14532D]/10">
              <p className="text-xs font-semibold text-[#54685C] mb-2">
                Your Recent Registration Enquiries on This Device
              </p>
              <ul className="space-y-1.5 text-xs text-[#3A4D42]">
                {savedList.map((item) => (
                  <li key={item.id} className="flex flex-wrap items-center justify-between gap-2">
                    <span>
                      <span className="font-mono font-semibold text-[#14532D]">{item.id}</span> ·{' '}
                      {item.pupilName} ({item.targetClass})
                    </span>
                    <span className="text-[#54685C]">{item.submittedAt}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
