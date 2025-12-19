import { useState, useEffect, useRef } from 'react';
import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Info } from 'lucide-react';
import HomePage from './pages/HomePage';
import AccommodationsPage from './pages/AccommodationsPage';
import CruiseBonusPage from './pages/CruiseBonusPage';
import TubingBonusPage from './pages/TubingBonusPage';
import RefundableOfferModal from './components/RefundableOfferModal';
import PackageInclusionLoader from './components/PackageInclusionLoader';
import Modal from './components/Modal';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [termsModalOpen, setTermsModalOpen] = useState(false);
  const [exitModalOpen, setExitModalOpen] = useState(false);
  const [exitModalShown, setExitModalShown] = useState(false);
  const [showStickyBookNow, setShowStickyBookNow] = useState(false);
  const [headerVisible, setHeaderVisible] = useState(true);
  const [activeSection, setActiveSection] = useState<'fire' | 'ice' | null>(null);
  const [showPackageLoader, setShowPackageLoader] = useState(false);
  const lastScrollY = useRef(0);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    if (exitModalShown) return;

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !exitModalShown) {
        setExitModalOpen(true);
        setExitModalShown(true);
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [exitModalShown]);

  useEffect(() => {
    const handleScroll = () => {
      const fireSection = document.getElementById('fire');
      const iceSection = document.getElementById('ice');
      const heroSection = document.getElementById('hero');
      const navOffset = 200;
      const currentScrollY = window.scrollY;
      const scrollDelta = currentScrollY - lastScrollY.current;

      if (fireSection && iceSection) {
        const fireTop = fireSection.getBoundingClientRect().top;
        const iceTop = iceSection.getBoundingClientRect().top;
        const fireBottom = fireSection.getBoundingClientRect().bottom;
        const iceBottom = iceSection.getBoundingClientRect().bottom;

        if (fireTop <= navOffset && fireBottom > navOffset) {
          setActiveSection('fire');
        } else if (iceTop <= navOffset && iceBottom > navOffset) {
          setActiveSection('ice');
        } else {
          setActiveSection(null);
        }
      }

      if (heroSection) {
        const heroBottom = heroSection.getBoundingClientRect().bottom;
        setShowStickyBookNow(heroBottom < 0);
      } else {
        setShowStickyBookNow(currentScrollY > 300);
      }

      if (currentScrollY < 100) {
        setHeaderVisible(true);
      } else if (Math.abs(scrollDelta) > 5) {
        if (scrollDelta > 0) {
          setHeaderVisible(false);
        } else {
          setHeaderVisible(true);
        }
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (exitModalOpen) {
          setExitModalOpen(false);
          return;
        }
        if (termsModalOpen) {
          setTermsModalOpen(false);
          return;
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [termsModalOpen, exitModalOpen]);

  const scrollToSection = (id: string) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          const offset = 140;
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.scrollY - offset;
          window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) {
        const offset = 140;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - offset;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      }
    }
    setMobileMenuOpen(false);
  };

  const handleNavBookNow = () => {
    alert('Booking functionality would be connected here');
  };

  const handleBookNow = () => {
    setShowPackageLoader(true);
  };

  const handlePackageComplete = () => {
    setShowPackageLoader(false);
    alert('Booking functionality would be connected here');
  };

  const handlePackageClose = () => {
    setShowPackageLoader(false);
  };

  return (
    <div className="min-h-screen-safe bg-white">
      <RefundableOfferModal
        isOpen={exitModalOpen}
        onClose={() => setExitModalOpen(false)}
        onAccept={() => {
          setExitModalOpen(false);
          handleBookNow();
        }}
      />

      <PackageInclusionLoader
        isVisible={showPackageLoader}
        onComplete={handlePackageComplete}
        onClose={handlePackageClose}
      />

      {/* Top Urgency Bar */}
      <div className={`fixed top-0 left-0 right-0 bg-[#0E827A] z-[60] py-2 px-3 sm:py-2.5 sm:px-4 transition-transform duration-300 md:translate-y-0 ${
        headerVisible ? 'translate-y-0' : '-translate-y-full'
      }`}>
        <p className="text-white text-center text-xs sm:text-sm font-medium flex items-center justify-center">
          <span className="flex items-center">
            <span className="mr-1.5 sm:mr-2">&#9889;</span>
            <span>OWNER EXCLUSIVE: $99 Refundable Deposit | No Blackout Dates Through March 2026</span>
          </span>
        </p>
      </div>

      {/* Main Navbar */}
      <nav className={`fixed top-9 sm:top-10 left-0 right-0 bg-white shadow-md z-50 transition-transform duration-300 md:translate-y-0 ${
        headerVisible ? 'translate-y-0' : '-translate-y-[calc(100%+2.5rem)]'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20">
            <div className="flex items-center">
              <Link to="/">
                <img
                  src="https://jonburtondesign.com/Fire-Ice/Logo/ExploriaResorts-Logo.png"
                  alt="Exploria Resorts"
                  className="h-10 sm:h-12 w-auto"
                />
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/" className={`font-medium transition-colors ${location.pathname === '/' ? 'text-orange-600' : 'text-gray-700 hover:text-orange-600'}`}>
                HOME
              </Link>
              <Link to="/accommodations" className={`font-medium transition-colors ${location.pathname === '/accommodations' ? 'text-orange-600' : 'text-gray-700 hover:text-orange-600'}`}>
                ACCOMMODATIONS
              </Link>
              <Link to="/snow-tubing" className={`font-medium transition-colors ${location.pathname === '/snow-tubing' ? 'text-orange-600' : 'text-gray-700 hover:text-orange-600'}`}>
                SNOW TUBING
              </Link>
              <Link to="/cruise-bonus" className={`font-medium transition-colors ${location.pathname === '/cruise-bonus' ? 'text-orange-600' : 'text-gray-700 hover:text-orange-600'}`}>
                CRUISE
              </Link>
              <button
                onClick={handleNavBookNow}
                className="w-40 bg-orange-600 text-white py-3 rounded-lg font-semibold hover:bg-orange-700 transition-all transform hover:scale-105 shadow-lg min-h-[44px]"
              >
                BOOK NOW
              </button>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-gray-700"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-4 py-4 space-y-3">
              <Link to="/" onClick={() => setMobileMenuOpen(false)} className={`block w-full text-left font-medium py-3 min-h-[44px] ${location.pathname === '/' ? 'text-orange-600' : 'text-gray-700 hover:text-orange-600'}`}>
                HOME
              </Link>
              <Link to="/accommodations" onClick={() => setMobileMenuOpen(false)} className={`block w-full text-left font-medium py-3 min-h-[44px] ${location.pathname === '/accommodations' ? 'text-orange-600' : 'text-gray-700 hover:text-orange-600'}`}>
                ACCOMMODATIONS
              </Link>
              <Link to="/snow-tubing" onClick={() => setMobileMenuOpen(false)} className={`block w-full text-left font-medium py-3 min-h-[44px] ${location.pathname === '/snow-tubing' ? 'text-orange-600' : 'text-gray-700 hover:text-orange-600'}`}>
                SNOW TUBING
              </Link>
              <Link to="/cruise-bonus" onClick={() => setMobileMenuOpen(false)} className={`block w-full text-left font-medium py-3 min-h-[44px] ${location.pathname === '/cruise-bonus' ? 'text-orange-600' : 'text-gray-700 hover:text-orange-600'}`}>
                CRUISE
              </Link>
              <button
                onClick={handleNavBookNow}
                className="w-full bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-700 transition-all min-h-[44px]"
              >
                BOOK NOW
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Page Content */}
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              onBookNow={handleBookNow}
              scrollToSection={scrollToSection}
              activeSection={activeSection}
              headerVisible={headerVisible}
            />
          }
        />
        <Route
          path="/accommodations"
          element={
            <div className="pt-28 sm:pt-32">
              <AccommodationsPage onBookNow={handleBookNow} />
            </div>
          }
        />
        <Route
          path="/cruise-bonus"
          element={
            <div className="pt-28 sm:pt-32">
              <CruiseBonusPage onBookNow={handleBookNow} />
            </div>
          }
        />
        <Route
          path="/snow-tubing"
          element={
            <div className="pt-28 sm:pt-32">
              <TubingBonusPage onBookNow={handleBookNow} />
            </div>
          }
        />
      </Routes>

      {/* Footer */}
      <footer className="bg-white py-16 border-t border-gray-200 md:mb-0 mb-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="mb-8">
              <img
                src="https://jonburtondesign.com/Fire-Ice/Logo/ExploriaResorts-Logo.png"
                alt="Exploria Resorts"
                className="h-16 w-auto mx-auto"
              />
            </div>

            <p className="text-gray-600 text-base leading-relaxed mb-10 max-w-3xl mx-auto">
              The vacation package being offered is provided by Club Exploria, LLC, the developer and seller of Club Exploria, a multi-site timeshare plan. (c) 2025 Club Exploria, LLC. All rights reserved.
            </p>

            <p className="text-gray-800 font-bold text-sm leading-relaxed mb-10 max-w-4xl mx-auto tracking-wide">
              THIS ADVERTISING MATERIAL IS BEING USED FOR THE PURPOSE OF SOLICITING SALES OF A VACATION OWNERSHIP PLAN. THE COMPLETE OFFERING TERMS ARE CONTAINED IN A PUBLIC OFFERING PLAN AVAILABLE FROM THE SPONSOR.
            </p>

            <div className="flex items-center justify-center space-x-2 text-base">
              <button
                onClick={() => setTermsModalOpen(true)}
                className="inline-flex items-center gap-1.5 text-slate-500 underline decoration-dotted underline-offset-4 hover:text-teal-900 cursor-pointer transition-colors"
              >
                <Info className="w-3.5 h-3.5" />
                <span>Terms & Conditions</span>
              </button>
              <span className="text-gray-400">|</span>
              <a href="#" className="inline-flex items-center gap-1.5 text-slate-500 underline decoration-dotted underline-offset-4 hover:text-teal-900 cursor-pointer transition-colors">
                <Info className="w-3.5 h-3.5" />
                <span>Privacy Policy</span>
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Legal & Trust Footer */}
      <div className="bg-[#0E827A] py-6 px-4 md:mb-0 mb-32">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs text-white/70 text-center leading-relaxed">
            Terms & Conditions: This promotional offer is exclusively for registered owners of Pocono Mountain Villas. The $99 deposit is required to secure dates and is 100% refundable upon check-in. Cruise vouchers are subject to carrier availability and do not include port taxes or airfare. Blue Lightning Tubing passes are valid during operating hours only. Offer expires 12/31/2024. Void where prohibited.
          </p>
        </div>
      </div>

      {/* Terms Modal */}
      <Modal
        isOpen={termsModalOpen}
        onClose={() => setTermsModalOpen(false)}
        variant="content"
        maxWidth="max-w-4xl"
      >
        <div className="max-h-[85vh] overflow-hidden">
          <div className="sticky top-0 bg-white border-b border-gray-200 px-4 sm:px-8 py-4 sm:py-6 flex items-center justify-between z-10 -mx-5 sm:-mx-8 -mt-5 sm:-mt-8 mb-4 sm:mb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Terms and Conditions</h2>
            <button
              onClick={() => setTermsModalOpen(false)}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600" />
            </button>
          </div>

          <div className="overflow-y-auto max-h-[calc(85vh-88px)] prose prose-gray max-w-none">
              <p className="text-gray-700 leading-relaxed mb-6">
                The vacation package being offered is provided by Club Exploria, LLC ("Sponsor"), a Delaware limited liability company whose address is 25 Town Center Boulevard, Suite C., Clermont, FL 34714. Sponsor is the developer and seller of Club Exploria, a multi-site timeshare plan.
              </p>

              <h3 className="text-lg font-bold text-gray-900 mt-8 mb-4 uppercase tracking-wide">
                Exploria Resorts Owner Participation Requirement
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                All owners on the account are required to travel and attend a minimum 60-minute Owner Update presentation together. The scheduled times of the Owner Update depends on the property location of the update. Failure of all parties on the account to travel and attend the required presentation will result in forfeiture of the package and associated gift(s). Exploria Resort property owners' accounts must be in good standing and cannot be in collections, bankruptcy nor have an active loan modification. Exploria Resorts Owners may not travel on a promotional package within six (6) months of their most recent stay/tour. Only one vacation package per household.
              </p>

              <h3 className="text-lg font-bold text-gray-900 mt-8 mb-4 uppercase tracking-wide">
                Cancellation & Refund Policy
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                This offer is non-refundable and non-transferable except as described herein or as required by law. Failure to comply with the rescheduling policy, attend the sales presentation, or meet the eligibility requirements will result in forfeiture of the package price and benefits of the package. You may cancel and request a refund at any time within thirty (30) days following the date that you purchased your vacation package.
              </p>

              <div className="bg-gray-100 rounded-xl p-6 mt-8">
                <p className="text-gray-800 font-bold text-sm leading-relaxed uppercase tracking-wide">
                  This advertising material is being used for the purpose of soliciting sales of a vacation ownership plan. The complete offering terms are contained in an offering plan available from the sponsor.
                </p>
              </div>
            </div>
          </div>
      </Modal>

      {/* Mobile Sticky Book Now Button */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-[45] md:hidden transition-all duration-300 ease-out ${
          showStickyBookNow ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0 pointer-events-none'
        }`}
        style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
      >
        <div className="bg-white/95 backdrop-blur-sm border-t border-gray-200 pt-3 shadow-[0_-4px_20px_rgba(0,0,0,0.1)]">
          <div className="px-4 pb-4">
            <button
              onClick={handleBookNow}
              className="w-full bg-orange-600 text-white py-3.5 rounded-xl text-base font-bold hover:bg-orange-700 transition-all shadow-lg flex items-center justify-center gap-2 min-h-[44px]"
            >
              <span>BOOK NOW</span>
              <span className="text-orange-200">|</span>
              <span className="text-orange-100 font-normal text-sm">$99 Refundable</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
