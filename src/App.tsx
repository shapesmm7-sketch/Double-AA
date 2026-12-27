import {useState} from 'react';
import {Navbar} from './components/Navbar';
import {HeroSection} from './components/HeroSection';
import {WhyDoubleAA} from './components/WhyDoubleAA';
import {ProgramsSection} from './components/ProgramsSection';
import {AdmissionsSection} from './components/AdmissionsSection';
import {CampusGallery} from './components/CampusGallery';
import {CalendarAndFaq} from './components/CalendarAndFaq';
import {RegistrationContactSection} from './components/RegistrationContactSection';
import {Footer} from './components/Footer';

export default function App() {
  const [preselectedClass, setPreselectedClass] = useState('K1');
  const [showFlyerModal, setShowFlyerModal] = useState(false);

  const scrollToRegister = () => {
    const el = document.getElementById('register');
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  const handleSelectClassForRegister = (classCode: string) => {
    setPreselectedClass(classCode);
    scrollToRegister();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFBF9] text-[#132018]">
      <Navbar onRegisterClick={scrollToRegister} />

      <main className="flex-1">
        <HeroSection
          onRegisterClick={scrollToRegister}
          onViewFlyerClick={() => setShowFlyerModal(true)}
        />
        <WhyDoubleAA />
        <ProgramsSection />
        <AdmissionsSection onSelectClassForRegister={handleSelectClassForRegister} />
        <CampusGallery
          showFlyerModal={showFlyerModal}
          onOpenFlyerModal={() => setShowFlyerModal(true)}
          onCloseFlyerModal={() => setShowFlyerModal(false)}
        />
        <CalendarAndFaq />
        <RegistrationContactSection preselectedClass={preselectedClass} />
      </main>

      <Footer />
    </div>
  );
}
