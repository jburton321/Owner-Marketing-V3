import { useState, useMemo } from 'react';
import { Flame, Snowflake, Ship, Home, Play, ChevronDown, ChevronLeft, ChevronRight, Quote, Gift, RotateCcw, CalendarCheck, Calendar, Clock, Utensils, TreePine, Waves, Gamepad2, Dumbbell, Star, Bed, Sofa, UtensilsCrossed, Tv, Mountain, Wifi, WashingMachine, Award, MapPin, Building, Building2 } from 'lucide-react';
import HowItWorksSection from '../components/HowItWorksSection';
import FinalCTASection from '../components/FinalCTASection';
import ExplorePoconosBento from '../components/ExplorePoconosBento';
import OfferShowcaseSection from '../components/OfferShowcaseSection';
import VideoModal from '../components/VideoModal';
import Modal from '../components/Modal';

interface HomePageProps {
  onBookNow: () => void;
  scrollToSection: (id: string) => void;
  activeSection: 'fire' | 'ice' | null;
  headerVisible: boolean;
}

interface Testimonial {
  quote: string;
  name: string;
  title: string;
  theme: 'orange' | 'ice';
}

const testimonials: Testimonial[] = [
  {
    quote: "I've been an owner for almost 20 years and have stayed at these villas everyt year.",
    name: "Theresa G.",
    title: "Vacation Owners",
    theme: "orange"
  },
  {
    quote: "Going to PMV gives my husband & 1 a moment to disconnect from the fast pace of life & truly enjoy ourselves.",
    name: "Kellen O.",
    title: "Vacation Owners",
    theme: "ice"
  },
  {
    quote: "We have been going for 30 years!!! So many fun traditions have been celebrated here. Now I get to take my daughter with her friends. So many fabulous updates. Great job!!!",
    name: "Alida Rizzo",
    title: "Vacation Owners",
    theme: "orange"
  },
  {
    quote: "As an owner of an exploria timeshare in Orlando, I had the privilege to stay a few nights at their pocono resort. Highly recommend! The villas are huge and there’s just so much space. There is a lot to do as well. Huge huge resort. Highly recommend. Exploria continues to surprise me",
    name: "Tylar Young",
    title: "Vacation Owners",
    theme: "ice"
  },
  {
    quote: "I have been a Owner for many years and it is always a pleasure to spend time in the Villas. The staff, crew members and accomadations are very nice. I always suggest to friends and family to come either with me or on their own. They would be pleased.",
    name: "black berries",
    title: "Vacation Owners",
    theme: "orange"
  }
];

const truncateText = (text: string, wordLimit: number) => {
  const words = text.split(' ');
  if (words.length <= wordLimit) return text;
  return words.slice(0, wordLimit).join(' ') + '...';
};

export default function HomePage({ onBookNow, scrollToSection, activeSection, headerVisible }: HomePageProps) {
  const [videoLightboxOpen, setVideoLightboxOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [galleryLightboxIndex, setGalleryLightboxIndex] = useState<number | null>(null);
  const [accommodationLightbox, setAccommodationLightbox] = useState<'villa' | 'resort' | null>(null);
  const [selectedTestimonial, setSelectedTestimonial] = useState<Testimonial | null>(null);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [videoUrl, setVideoUrl] = useState('');

  const accommodationImages = [
    { src: 'https://jonburtondesign.com/Fire-Ice/images/Accommodations/LivingRoom.webp', label: 'Spacious Living Room' },
    { src: 'https://jonburtondesign.com/Fire-Ice/images/Accommodations/bedroom1.webp', label: 'Cozy Bedroom' },
    { src: 'https://jonburtondesign.com/Fire-Ice/images/Accommodations/kitchen.webp', label: 'Fully-Equipped Kitchen' },
    { src: 'https://jonburtondesign.com/Fire-Ice/images/Accommodations/bathroom1.webp', label: 'Modern Bathroom' },
    { src: 'https://jonburtondesign.com/Fire-Ice/images/Accommodations/bathroom2.webp', label: 'Spa-Style Bath' },
  ];

  const activityImages = [
    { src: 'https://jonburtondesign.com/Fire-Ice/images/Things%20to%20Do/Snow%201.png', label: 'Winter Adventures' },
    { src: 'https://jonburtondesign.com/Fire-Ice/images/Things%20to%20Do/Snow%202.png', label: 'Snow Tubing Fun' },
    { src: 'https://jonburtondesign.com/Fire-Ice/images/Things%20to%20Do/Snow%203.png', label: 'Ski Slopes' },
    { src: 'https://jonburtondesign.com/Fire-Ice/images/Things%20to%20Do/Snow%204.png', label: 'Mountain Thrills' },
    { src: 'https://jonburtondesign.com/Fire-Ice/images/Things%20to%20Do/Snow%205.png', label: 'Family Snow Day' },
    { src: 'https://jonburtondesign.com/Fire-Ice/images/Things%20to%20Do/Snow%206.png', label: 'Ice Adventures' },
  ];

  const galleryImages = useMemo(() =>
    [...accommodationImages, ...activityImages].sort(() => Math.random() - 0.5),
    []
  );

  const handlePrevImage = () => {
    setGalleryLightboxIndex((prev) =>
      prev === null ? null : prev === 0 ? galleryImages.length - 1 : prev - 1
    );
  };

  const handleNextImage = () => {
    setGalleryLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % galleryImages.length
    );
  };

  const handlePlayVideo = (url: string) => {
    setVideoUrl(url);
    setIsVideoOpen(true);
  };

  return (
    <>
      {/* Hero Section */}
      <section id="hero" className="relative pt-28 sm:pt-32 min-h-screen-safe flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          >
            <source src="https://jonburtondesign.com/Fire-Ice/media/hero-vid.mov" type="video/quicktime" />
            <source src="https://jonburtondesign.com/Fire-Ice/media/hero-vid.mov" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-12 lg:py-16">
          <div className="inline-flex items-center px-5 py-2.5 bg-teal-600 rounded-full mb-4">
            <span className="text-white font-bold text-sm tracking-wide">Exploria Resorts Owner Promotion Offer</span>
          </div>
          <p className="text-xl sm:text-2xl md:text-3xl text-white font-bold mb-1 drop-shadow-md tracking-wide">
            4-Day/3-Night
          </p>
          <img
            src="https://jonburtondesign.com/Fire-Ice/Logo/FireIceLogo.png"
            alt="Exploria Resorts"
            className="h-16 sm:h-24 lg:h-28 w-auto max-w-full mx-auto mb-1 drop-shadow-xl object-contain"
          />

          <h1 className="text-lg sm:text-2xl md:text-3xl font-bold text-white mb-2 tracking-tight drop-shadow-lg">
            Your Complimentary Poconos Mountain Getaway
          </h1>

          <p className="text-lg sm:text-xl lg:text-2xl text-white mb-8 lg:mb-10 font-light max-w-3xl mx-auto drop-shadow-md">
            Stay In a cozy One-Bedroom Condo with private fireplace.
          </p>

          <div className="flex flex-col items-center gap-5 lg:gap-6">
            <button
              onClick={() => setVideoLightboxOpen(true)}
              className="group"
            >
              <div className="relative w-16 h-16 lg:w-20 lg:h-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-white/30 group-hover:scale-110 transition-all duration-300 border-2 border-white/50">
                <span className="absolute inset-0 rounded-full bg-white/20 animate-ping"></span>
                <Play className="relative w-6 h-6 lg:w-8 lg:h-8 text-white fill-white ml-1" />
              </div>
            </button>

            <button
              onClick={onBookNow}
              className="w-full sm:w-64 bg-orange-600 text-white py-4 lg:py-5 rounded-lg text-base sm:text-lg lg:text-xl font-bold hover:bg-orange-700 transition-all transform hover:scale-105 shadow-2xl"
            >
              BOOK NOW
            </button>
            <p className="text-white/80 text-sm mt-3">
              Your Refundable Deposit Today: <span className="font-bold text-white">$99 Only</span>
            </p>
          </div>
        </div>
      </section>

      {/* Scrolling Gallery */}
      <section className="py-12 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <p className="text-gray-500 uppercase tracking-widest text-sm font-semibold mb-2">Pocono Mountain Villas</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">Your Mountain Escape Awaits</h2>
        </div>

        <div className="relative">
          <div className="flex space-x-6 overflow-x-auto pb-8 px-4 sm:px-6 lg:px-8 scrollbar-hide scroll-smooth snap-x snap-mandatory touch-scroll">
            {galleryImages.map((image, index) => (
              <div
                key={index}
                onClick={() => setGalleryLightboxIndex(index)}
                className="flex-shrink-0 w-72 md:w-80 lg:w-96 snap-start group cursor-pointer"
              >
                <div className="relative h-56 md:h-64 lg:h-72 rounded-2xl overflow-hidden shadow-xl">
                  <img
                    src={image.src}
                    alt={image.label}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="text-white font-semibold text-lg">{image.label}</p>
                    <div className="h-1 w-12 bg-orange-500 mt-2 group-hover:w-20 transition-all duration-300"></div>
                  </div>
                  <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 border border-white/30">
                    <span className="text-white text-sm font-bold">{String(index + 1).padStart(2, '0')}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="absolute left-0 top-0 bottom-8 w-16 bg-gradient-to-r from-white to-transparent pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-8 w-16 bg-gradient-to-l from-white to-transparent pointer-events-none"></div>
        </div>
      </section>

      <OfferShowcaseSection onBookNow={onBookNow} />

      {/* Interior Anchor Navigation - Fire & Ice Split Design */}
      <div className={`sticky z-30 transition-all duration-300 ${
        headerVisible ? 'top-[6.25rem] sm:top-[7.5rem]' : 'top-0 md:top-[7.5rem]'
      }`}>
        <div>
          <div className="bg-white py-1.5 border-b border-gray-200">
            <p className="text-center text-gray-500 text-xs tracking-[0.2em] uppercase font-medium">Choose Your Experience</p>
          </div>
          <div className="relative flex overflow-hidden shadow-2xl">
            <button
              onClick={() => scrollToSection('fire')}
              className={`group relative flex-1 flex items-center justify-center h-16 transition-all duration-300 ${
                activeSection === 'fire'
                  ? 'bg-gradient-to-r from-orange-500 to-orange-400'
                  : 'bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-500 hover:to-orange-400'
              }`}
            >
              <div className="relative flex items-center space-x-3">
                <Flame className={`w-5 h-5 text-white ${activeSection === 'fire' ? 'animate-pulse' : 'group-hover:animate-pulse'}`} />
                <span className="text-white font-bold tracking-widest text-sm sm:text-base">FIRE</span>
              </div>
              <div className={`absolute bottom-0 left-0 right-0 h-1 bg-orange-300 transition-transform duration-300 origin-left ${
                activeSection === 'fire' ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
              }`}></div>
              {activeSection === 'fire' && (
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-orange-400"></div>
              )}
            </button>

            <div className="relative w-0">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white shadow-lg flex items-center justify-center z-10">
                <span className="text-gray-600 font-bold text-xs">OR</span>
              </div>
            </div>

            <button
              onClick={() => scrollToSection('ice')}
              className={`group relative flex-1 flex items-center justify-center h-16 transition-all duration-300 ${
                activeSection === 'ice'
                  ? 'bg-gradient-to-r from-ice-400 to-ice-500'
                  : 'bg-gradient-to-r from-ice-500 to-ice-600 hover:from-ice-400 hover:to-ice-500'
              }`}
            >
              <div className="relative flex items-center space-x-3">
                <Snowflake className={`w-5 h-5 text-white ${activeSection === 'ice' ? 'animate-pulse' : 'group-hover:animate-pulse'}`} />
                <span className="text-white font-bold tracking-widest text-sm sm:text-base">ICE</span>
              </div>
              <div className={`absolute bottom-0 left-0 right-0 h-1 bg-ice-300 transition-transform duration-300 origin-right ${
                activeSection === 'ice' ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
              }`}></div>
              {activeSection === 'ice' && (
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-ice-400"></div>
              )}
            </button>
          </div>
        </div>
      </div>

      <HowItWorksSection onBookNow={onBookNow} />

      {/* Fire Package Section */}
      <section id="fire" className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://jonburtondesign.com/Fire-Ice/images/HOME/Cruise.png"
            alt="Caribbean Cruise"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
          <div className="max-w-2xl">
            <div className="bg-white/90 backdrop-blur-md border border-white rounded-2xl p-8 shadow-lg">
              <div className="inline-flex items-center px-5 py-2 bg-orange-500 rounded-full mb-6">
                <Flame className="w-4 h-4 text-white mr-2" />
                <span className="text-white font-bold text-sm tracking-wide">FIRE PACKAGE</span>
              </div>

              <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-4">
                5-Day Caribbean<br />Cruise Voucher
              </h2>

              <p className="text-lg text-gray-700 mb-6">
                5-Day Caribbean Cruise for Two | <span className="font-bold text-orange-600">$1,975 Retail Value</span>
              </p>

              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Ship className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <h3 className="text-gray-900 font-bold text-lg mb-1">The Experience</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Receive a voucher valid for a 5-day/4-night cruise to tropical destinations on one of the most popular cruise lines.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 mb-8">
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Waves className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <h3 className="text-gray-900 font-bold text-lg mb-1">The Vibe</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Sun, sand, and sea. Redeem this voucher for a future romantic getaway or family trip.
                  </p>
                </div>
              </div>

              <div className="flex flex-row gap-3 items-center">
                <button
                  onClick={onBookNow}
                  className="w-full sm:w-64 bg-orange-600 text-white py-4 rounded-lg text-lg font-bold hover:bg-orange-700 transition-all transform hover:scale-105 shadow-xl flex items-center justify-center gap-2"
                >
                  <span>Choose Fire</span>
                  <Flame className="w-5 h-5" />
                </button>
                <button
                  onClick={() => handlePlayVideo('https://www.youtube.com/embed/FIRE_PACKAGE_VIDEO_ID')}
                  className="bg-transparent border-2 border-orange-500 text-orange-600 p-4 rounded-lg hover:bg-orange-50 transition-all flex items-center justify-center"
                  aria-label="Watch video"
                >
                  <Play size={24} fill="currentColor" />
                </button>
              </div>
              <p className="text-gray-500 text-sm mt-3">
                Your Refundable Deposit Today: <span className="font-bold text-orange-600">$99 Only</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Ice Package Section */}
      <section id="ice" className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://jonburtondesign.com/Fire-Ice/images/HOME/Snowtubing.png"
            alt="Snow Tubing"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full flex justify-end">
          <div className="max-w-2xl">
            <div className="bg-white/90 backdrop-blur-md border border-white rounded-2xl p-8 shadow-lg">
              <div className="inline-flex items-center px-5 py-2 bg-teal-600 rounded-full mb-6">
                <Snowflake className="w-4 h-4 text-white mr-2" />
                <span className="text-white font-bold text-sm tracking-wide">ICE PACKAGE</span>
              </div>

              <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-4">
                White Lightning<br />Snow Tubing
              </h2>

              <p className="text-lg text-gray-700 mb-6">
                4 Premium Passes Included | <span className="font-bold text-teal-600">$120 Value</span>
              </p>

              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Home className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <h3 className="text-gray-900 font-bold text-lg mb-1">Right On Site</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Located directly at Pocono Mountain Villas! The only all-season tubing experience in the Poconos.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 mb-8">
                <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Snowflake className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <h3 className="text-gray-900 font-bold text-lg mb-1">The Experience</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    No skills required! Step onto the magic carpet lift and zoom down the runs. LED lighting for night tubing.
                  </p>
                </div>
              </div>

              <div className="flex flex-row gap-3 items-center">
                <button
                  onClick={onBookNow}
                  className="w-full sm:w-64 bg-teal-600 text-white py-4 rounded-lg text-lg font-bold hover:bg-teal-700 transition-all transform hover:scale-105 shadow-xl flex items-center justify-center gap-2"
                >
                  <span>Choose Ice</span>
                  <Snowflake className="w-5 h-5" />
                </button>
                <button
                  onClick={() => handlePlayVideo('https://www.youtube.com/embed/ICE_PACKAGE_VIDEO_ID')}
                  className="bg-transparent border-2 border-teal-600 text-teal-700 p-4 rounded-lg hover:bg-teal-50 transition-all flex items-center justify-center"
                  aria-label="Watch video"
                >
                  <Play size={24} fill="currentColor" />
                </button>
              </div>
              <p className="text-gray-500 text-sm mt-3">
                Your Refundable Deposit Today: <span className="font-bold text-teal-600">$99 Only</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Accommodations Section */}
      <section id="accommodations" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Your Mountain Home
            </h2>
            <p className="text-lg md:text-xl text-gray-700 font-light">
              Stay in a Beautiful One-Bedroom Villa with Fireplace
            </p>
          </div>
        </div>

        {/* The Villa - Image Left, Content Right */}
        <div className="bg-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              <div
                onClick={() => setAccommodationLightbox('villa')}
                className="group relative h-96 lg:h-[500px] overflow-hidden rounded-2xl shadow-xl cursor-pointer transition-all duration-500 hover:shadow-2xl"
              >
                <img
                  src="https://jonburtondesign.com/Fire-Ice/images/Accommodations/LivingRoom.webp"
                  alt="Villa Interior"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent"></div>
                <div className="absolute top-6 left-6">
                  <span className="inline-flex items-center gap-2 bg-orange-600 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                    <Flame className="w-4 h-4" />
                    Private Fireplace
                  </span>
                </div>
              </div>

              <div>
                <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">The Villa</h3>
                <p className="text-orange-600 font-semibold mb-6 text-lg">Your Personal Mountain Retreat</p>
                <p className="text-gray-700 leading-relaxed mb-8 text-lg">
                  Unwind by the warm glow of your private electric fireplace. Your multi-story One-Bedroom villa features a fully equipped kitchen, separate living area, whirlpool tub, in-unit washer and dryer, and a private balcony with stunning views of the golf course and woodlands.
                </p>
                <div className="flex flex-wrap gap-3 mb-8">
                  <span className="inline-flex items-center gap-1.5 text-sm text-gray-600 bg-slate-100 px-4 py-2 rounded-full">
                    <Bed className="w-4 h-4 text-teal-600" />
                    King Bed
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm text-gray-600 bg-slate-100 px-4 py-2 rounded-full">
                    <UtensilsCrossed className="w-4 h-4 text-teal-600" />
                    Full Kitchen
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm text-gray-600 bg-slate-100 px-4 py-2 rounded-full">
                    <Wifi className="w-4 h-4 text-teal-600" />
                    Free WiFi
                  </span>
                </div>
                <div>
                  <button
                    onClick={onBookNow}
                    className="w-full sm:w-64 bg-orange-600 text-white py-4 rounded-lg text-lg font-bold hover:bg-orange-700 transition-all transform hover:scale-105 shadow-xl"
                  >
                    BOOK NOW
                  </button>
                  <p className="text-gray-500 text-sm mt-3">
                    Your Refundable Deposit Today: <span className="font-bold text-orange-600">$99 Only</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* The Resort - Content Left, Image Right */}
        <div className="bg-[#F9FAFC] py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              <div className="order-2 lg:order-1">
                <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">The Resort</h3>
                <p className="text-teal-600 font-semibold mb-6 text-lg">World-Class Amenities Await</p>
                <p className="text-gray-700 leading-relaxed mb-8 text-lg">
                  Located on 400 acres in the scenic Poconos, you'll have access to The Warehouse Tavern & Grill for wood-fired pizza and craft drinks, White Lightning Snow Tubing, indoor and outdoor pools, the 18-hole Pocono Hills Golf Course, and breathtaking mountain views.
                </p>
                <div className="flex flex-wrap gap-3 mb-8">
                  <span className="inline-flex items-center gap-1.5 text-sm text-gray-600 bg-white px-4 py-2 rounded-full">
                    <Waves className="w-4 h-4 text-teal-600" />
                    Pools
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm text-gray-600 bg-white px-4 py-2 rounded-full">
                    <Utensils className="w-4 h-4 text-teal-600" />
                    Restaurant
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm text-gray-600 bg-white px-4 py-2 rounded-full">
                    <Building2 className="w-4 h-4 text-teal-600" />
                    On-site Amenities
                  </span>
                </div>
                <div>
                  <button
                    onClick={onBookNow}
                    className="w-full sm:w-64 bg-orange-600 text-white py-4 rounded-lg text-lg font-bold hover:bg-orange-700 transition-all transform hover:scale-105 shadow-xl"
                  >
                    BOOK NOW
                  </button>
                  <p className="text-gray-500 text-sm mt-3">
                    Your Refundable Deposit Today: <span className="font-bold text-orange-600">$99 Only</span>
                  </p>
                </div>
              </div>

              <div
                onClick={() => setAccommodationLightbox('resort')}
                className="group relative h-96 lg:h-[500px] overflow-hidden rounded-2xl shadow-xl cursor-pointer transition-all duration-500 hover:shadow-2xl order-1 lg:order-2"
              >
                <img
                  src="https://jonburtondesign.com/Fire-Ice/images/Accommodations/Resort-Exterior.png"
                  alt="Resort Amenities"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent"></div>
                <div className="absolute top-6 left-6">
                  <span className="inline-flex items-center gap-2 bg-teal-600 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                    <Building2 className="w-4 h-4" />
                    On-site Amenities
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Amenities & Accommodations Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Things To Do */}
            <div>
              <div className="mb-6 sm:mb-8">
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                  Things To Do
                </h3>
                <div className="h-1 w-20 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full"></div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 sm:gap-y-6 gap-x-6 sm:gap-x-8">
                <div className="flex items-center space-x-4 group">
                  <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center group-hover:bg-teal-100 transition-colors">
                    <Utensils className="w-6 h-6 text-teal-600" />
                  </div>
                  <span className="text-gray-800 font-medium">Onsite Bar & Restaurant</span>
                </div>
                <div className="flex items-center space-x-4 group">
                  <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center group-hover:bg-teal-100 transition-colors">
                    <Star className="w-6 h-6 text-teal-600" />
                  </div>
                  <span className="text-gray-800 font-medium">Nearby Activities</span>
                </div>
                <div className="flex items-center space-x-4 group">
                  <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center group-hover:bg-teal-100 transition-colors">
                    <Play className="w-6 h-6 text-teal-600" />
                  </div>
                  <span className="text-gray-800 font-medium">Mini Golf</span>
                </div>
                <div className="flex items-center space-x-4 group">
                  <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center group-hover:bg-teal-100 transition-colors">
                    <Snowflake className="w-6 h-6 text-teal-600" />
                  </div>
                  <span className="text-gray-800 font-medium">Tubing - All Year</span>
                </div>
                <div className="flex items-center space-x-4 group">
                  <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center group-hover:bg-teal-100 transition-colors">
                    <TreePine className="w-6 h-6 text-teal-600" />
                  </div>
                  <span className="text-gray-800 font-medium">Horseback Riding</span>
                </div>
                <div className="flex items-center space-x-4 group">
                  <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center group-hover:bg-teal-100 transition-colors">
                    <Waves className="w-6 h-6 text-teal-600" />
                  </div>
                  <span className="text-gray-800 font-medium">Indoor & Outdoor Pools</span>
                </div>
                <div className="flex items-center space-x-4 group">
                  <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center group-hover:bg-teal-100 transition-colors">
                    <Building2 className="w-6 h-6 text-teal-600" />
                  </div>
                  <span className="text-gray-800 font-medium">On-site Amenities</span>
                </div>
                <div className="flex items-center space-x-4 group">
                  <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center group-hover:bg-teal-100 transition-colors">
                    <Gamepad2 className="w-6 h-6 text-teal-600" />
                  </div>
                  <span className="text-gray-800 font-medium">Arcade</span>
                </div>
                <div className="flex items-center space-x-4 group">
                  <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center group-hover:bg-teal-100 transition-colors">
                    <Play className="w-6 h-6 text-teal-600" />
                  </div>
                  <span className="text-gray-800 font-medium">Playground</span>
                </div>
                <div className="flex items-center space-x-4 group">
                  <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center group-hover:bg-teal-100 transition-colors">
                    <Dumbbell className="w-6 h-6 text-teal-600" />
                  </div>
                  <span className="text-gray-800 font-medium">Fitness Center</span>
                </div>
              </div>
            </div>

            {/* One Bedroom Accommodations */}
            <div>
              <div className="mb-6 sm:mb-8">
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                  One Bedroom Villa
                </h3>
                <div className="h-1 w-20 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full"></div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 sm:gap-y-6 gap-x-6 sm:gap-x-8">
                <div className="flex items-center space-x-4 group">
                  <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center group-hover:bg-orange-100 transition-colors">
                    <Bed className="w-6 h-6 text-orange-600" />
                  </div>
                  <span className="text-gray-800 font-medium">Queen Bed</span>
                </div>
                <div className="flex items-center space-x-4 group">
                  <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center group-hover:bg-orange-100 transition-colors">
                    <UtensilsCrossed className="w-6 h-6 text-orange-600" />
                  </div>
                  <span className="text-gray-800 font-medium">Dining Room</span>
                </div>
                <div className="flex items-center space-x-4 group">
                  <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center group-hover:bg-orange-100 transition-colors">
                    <Sofa className="w-6 h-6 text-orange-600" />
                  </div>
                  <span className="text-gray-800 font-medium">Sofa Bed</span>
                </div>
                <div className="flex items-center space-x-4 group">
                  <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center group-hover:bg-orange-100 transition-colors">
                    <Tv className="w-6 h-6 text-orange-600" />
                  </div>
                  <span className="text-gray-800 font-medium">Living Room</span>
                </div>
                <div className="flex items-center space-x-4 group">
                  <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center group-hover:bg-orange-100 transition-colors">
                    <Flame className="w-6 h-6 text-orange-600" />
                  </div>
                  <span className="text-gray-800 font-medium">Fireplace</span>
                </div>
                <div className="flex items-center space-x-4 group">
                  <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center group-hover:bg-orange-100 transition-colors">
                    <Mountain className="w-6 h-6 text-orange-600" />
                  </div>
                  <span className="text-gray-800 font-medium">Private Balcony</span>
                </div>
                <div className="flex items-center space-x-4 group">
                  <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center group-hover:bg-orange-100 transition-colors">
                    <Utensils className="w-6 h-6 text-orange-600" />
                  </div>
                  <span className="text-gray-800 font-medium">Full Kitchen</span>
                </div>
                <div className="flex items-center space-x-4 group">
                  <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center group-hover:bg-orange-100 transition-colors">
                    <Home className="w-6 h-6 text-orange-600" />
                  </div>
                  <span className="text-gray-800 font-medium">Sleeps 4 Guests</span>
                </div>
                <div className="flex items-center space-x-4 group">
                  <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center group-hover:bg-orange-100 transition-colors">
                    <Wifi className="w-6 h-6 text-orange-600" />
                  </div>
                  <span className="text-gray-800 font-medium">Free WiFi</span>
                </div>
                <div className="flex items-center space-x-4 group">
                  <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center group-hover:bg-orange-100 transition-colors">
                    <WashingMachine className="w-6 h-6 text-orange-600" />
                  </div>
                  <span className="text-gray-800 font-medium">Washer & Dryer</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Owners Love This Offer */}
      <section className="py-20 bg-[#F9FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center gap-16">
            <div className="lg:w-2/5">
              <p className="text-[#0E827A] font-semibold tracking-wide uppercase text-sm mb-3">Owner Promotion</p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                Why Owners Love This Offer
              </h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Everything you need for an unforgettable Pocono getaway, with flexibility that fits your schedule.
              </p>
              <button
                onClick={onBookNow}
                className="w-full sm:w-64 bg-orange-600 text-white py-4 rounded-lg text-lg font-bold hover:bg-orange-700 transition-all transform hover:scale-105 shadow-lg"
              >
                BOOK NOW
              </button>
              <p className="text-gray-500 text-sm mt-3">
                Your Refundable Deposit Today: <span className="font-bold text-orange-600">$99 Only</span>
              </p>
            </div>

            <div className="lg:w-3/5">
              <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl">
                <video
                  className="w-full h-full"
                  controls
                  src="https://jonburtondesign.com/Fire-Ice/media/Exploria%20Poconos%20Owner%20Testimonial%20Compressed%20.mp4"
                >
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-[#F9FAFC] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <div className="text-center">
            <p className="text-orange-600 uppercase tracking-widest text-sm font-semibold mb-4">Real Stories</p>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              What Our Owners Are Saying
            </h2>
          </div>
        </div>

        <div className="relative">
          <div className="flex gap-4 sm:gap-6 overflow-x-auto pb-8 px-4 sm:px-6 lg:px-8 snap-x snap-mandatory scrollbar-hide touch-scroll">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-[280px] sm:w-[350px] bg-white rounded-2xl shadow-lg p-6 sm:p-8 relative snap-start"
              >
                <Quote className={`absolute top-4 sm:top-6 right-4 sm:right-6 w-8 h-8 sm:w-10 sm:h-10 ${testimonial.theme === 'orange' ? 'text-orange-100' : 'text-ice-100'}`} />
                <div className="relative z-10">
                  <p className="text-gray-700 text-base sm:text-lg leading-relaxed mb-2">
                    "{truncateText(testimonial.quote, 15)}"
                  </p>
                  <button
                    onClick={() => setSelectedTestimonial(testimonial)}
                    className={`text-sm font-medium mb-4 sm:mb-6 ${testimonial.theme === 'orange' ? 'text-orange-600 hover:text-orange-700' : 'text-teal-600 hover:text-teal-700'} transition-colors`}
                  >
                    Read more
                  </button>
                  <div className="border-t border-gray-100 pt-4">
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.title}</p>
                  </div>
                </div>
              </div>
            ))}
            <div className="flex-shrink-0 w-4"></div>
          </div>
        </div>
      </section>

      <ExplorePoconosBento />

      {/* Trust Indicator Ribbon */}
      <section className="py-12 bg-[#F9FAFC]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6">
            <div className="flex flex-col items-center text-center">
              <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-md mb-4">
                <Award className="w-8 h-8 text-teal-600" />
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-1">Rated 4.8/5</h3>
              <p className="text-gray-600 text-sm">by Owners</p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-md mb-4">
                <MapPin className="w-8 h-8 text-teal-600" />
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-1">East Stroudsburg, PA</h3>
              <p className="text-gray-600 text-sm">Heart of the Poconos</p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-md mb-4">
                <Building className="w-8 h-8 text-teal-600" />
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-1">25+ Years</h3>
              <p className="text-gray-600 text-sm">of Exploria Hospitality</p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-md mb-4">
                <RotateCcw className="w-8 h-8 text-teal-600" />
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-1">100% Refundable</h3>
              <p className="text-gray-600 text-sm">$99 Deposit</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-teal-600 uppercase tracking-widest text-sm font-semibold mb-4">Got Questions?</p>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {[
              {
                question: 'Is the $99 deposit really refundable?',
                answer: 'Yes, 100%. Your deposit is fully refunded after you attend your 90-minute Owner Update presentation during your stay. No hoops, no hassles.'
              },
              {
                question: 'What is included in the Cruise Voucher?',
                answer: 'Your voucher covers a 5-day/4-night cruise for two adults on Carnival, Celebrity, or MSC cruise lines. Choose from Bahamas, Mexico, or Western Caribbean. Port fees and taxes are additional (typically $150-$250 per person).'
              },
              {
                question: 'Do I have to know my travel dates now?',
                answer: 'No. Book now and pick your dates later. Our concierge will contact you within 48 hours to help finalize your reservation. Travel anytime through March 31, 2026 with no blackout dates.'
              },
              {
                question: 'Who is eligible for this offer?',
                answer: 'This offer is for existing Exploria Resort Owners in good standing.'
              },
              {
                question: 'What is the Owner Update presentation?',
                answer: "It's a 90-minute session where we share what's new with Exploria Resorts, including new destinations, owner benefits, and upgrade opportunities. Attendance is required for deposit refund, but there's no obligation to purchase anything."
              },
              {
                question: 'Can I bring my family?',
                answer: 'Absolutely! Your 1-bedroom Tree Top villa sleeps up to 4 guests with a queen bed and queen sleeper sofa. The 4 tubing passes (if selected) cover the whole family.'
              },
              {
                question: 'What if I need to cancel?',
                answer: "Contact our concierge team to reschedule. We want you to enjoy your vacation—life happens and we'll work with you."
              }
            ].map((faq, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left bg-white hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-gray-900 text-lg pr-4">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-500 flex-shrink-0 transition-transform duration-300 ${
                      openFaq === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openFaq === index ? 'max-h-48' : 'max-h-0'
                  }`}
                >
                  <div className="p-6 pt-0 text-gray-600 leading-relaxed">
                    {faq.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTASection onBookNow={onBookNow} />

      {/* Video Lightbox */}
      <Modal
        isOpen={videoLightboxOpen}
        onClose={() => setVideoLightboxOpen(false)}
        variant="media"
        maxWidth="max-w-4xl"
      >
        <div className="relative w-full aspect-video bg-gray-900 rounded-xl overflow-hidden shadow-2xl">
          <video
            className="w-full h-full"
            controls
            autoPlay
            src="https://jonburtondesign.com/Fire-Ice/media/Exploria%20Resort%20Resort%20Walk%20Through%20Winter_1.mp4"
          >
            Your browser does not support the video tag.
          </video>
        </div>
      </Modal>

      {/* Gallery Lightbox */}
      <Modal
        isOpen={galleryLightboxIndex !== null}
        onClose={() => setGalleryLightboxIndex(null)}
        variant="media"
        maxWidth="max-w-5xl"
      >
        {galleryLightboxIndex !== null && (
          <>
            <button
              onClick={(e) => {
                e.stopPropagation();
                handlePrevImage();
              }}
              className="absolute left-6 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 transition-colors z-10 bg-black/50 backdrop-blur-sm rounded-full p-3 hover:bg-black/70"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                handleNextImage();
              }}
              className="absolute right-6 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 transition-colors z-10 bg-black/50 backdrop-blur-sm rounded-full p-3 hover:bg-black/70"
            >
              <ChevronRight className="w-8 h-8" />
            </button>

            <div className="relative w-full">
              <img
                src={galleryImages[galleryLightboxIndex].src}
                alt={galleryImages[galleryLightboxIndex].label}
                className="w-full h-auto max-h-[85vh] object-contain rounded-xl shadow-2xl"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 rounded-b-xl">
                <p className="text-white text-xl font-semibold text-center">{galleryImages[galleryLightboxIndex].label}</p>
                <p className="text-white/70 text-sm text-center mt-1">{galleryLightboxIndex + 1} / {galleryImages.length}</p>
              </div>
            </div>
          </>
        )}
      </Modal>

      {/* Accommodation Lightbox */}
      <Modal
        isOpen={accommodationLightbox !== null}
        onClose={() => setAccommodationLightbox(null)}
        variant="content"
        maxWidth="max-w-4xl"
      >
        {accommodationLightbox && (
          <div className="max-h-[90vh] overflow-hidden">
            {accommodationLightbox === 'villa' ? (
              <>
                <div className="relative h-64 md:h-80">
                  <img
                    src="https://jonburtondesign.com/Fire-Ice/images/Accommodations/LivingRoom.webp"
                    alt="Villa Interior"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-6 left-8 right-8">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-orange-600 rounded-lg">
                        <Flame className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-3xl md:text-4xl font-bold text-white drop-shadow-lg">The Villa</h3>
                    </div>
                    <p className="text-white/90 text-lg">Your Personal Mountain Retreat</p>
                  </div>
                </div>
                <div className="p-8 overflow-y-auto max-h-[calc(90vh-20rem)]">
                  <p className="text-gray-700 text-lg leading-relaxed mb-8">
                    Escape to your private multi-story Tree Top villa, where comfort meets mountain elegance. Unwind by the warm glow of your private electric fireplace after a day of adventure. Your home away from home features a fully equipped kitchen for preparing family meals, a separate living area perfect for relaxing, a luxurious whirlpool tub, convenient in-unit washer and dryer, and a private balcony offering stunning panoramic views of the championship golf course and serene woodlands.
                  </p>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                    <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
                      <Bed className="w-6 h-6 text-teal-600" />
                      <span className="text-gray-800 font-medium">King Bed</span>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
                      <Sofa className="w-6 h-6 text-teal-600" />
                      <span className="text-gray-800 font-medium">Queen Sleeper Sofa</span>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
                      <UtensilsCrossed className="w-6 h-6 text-teal-600" />
                      <span className="text-gray-800 font-medium">Full Kitchen</span>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
                      <Flame className="w-6 h-6 text-teal-600" />
                      <span className="text-gray-800 font-medium">Electric Fireplace</span>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
                      <Waves className="w-6 h-6 text-teal-600" />
                      <span className="text-gray-800 font-medium">Whirlpool Tub</span>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
                      <Wifi className="w-6 h-6 text-teal-600" />
                      <span className="text-gray-800 font-medium">Free WiFi</span>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
                      <WashingMachine className="w-6 h-6 text-teal-600" />
                      <span className="text-gray-800 font-medium">Washer & Dryer</span>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
                      <Mountain className="w-6 h-6 text-teal-600" />
                      <span className="text-gray-800 font-medium">Private Balcony</span>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
                      <Home className="w-6 h-6 text-teal-600" />
                      <span className="text-gray-800 font-medium">Sleeps 4 Guests</span>
                    </div>
                  </div>

                  <div className="bg-orange-50 border border-orange-100 rounded-xl p-6">
                    <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                      <Star className="w-5 h-5 text-orange-600" />
                      Villa Highlights
                    </h4>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-gray-700">
                      <li className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-orange-500 rounded-full" />
                        Multi-story layout for added privacy
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-orange-500 rounded-full" />
                        Golf course and woodland views
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-orange-500 rounded-full" />
                        Cozy fireplace ambiance
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-orange-500 rounded-full" />
                        Perfect for families or couples
                      </li>
                    </ul>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="relative h-64 md:h-80">
                  <img
                    src="https://jonburtondesign.com/Fire-Ice/images/Accommodations/Resort-Exterior.png"
                    alt="Resort Exterior"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-6 left-8 right-8">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-teal-600 rounded-lg">
                        <Mountain className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-3xl md:text-4xl font-bold text-white drop-shadow-lg">The Resort</h3>
                    </div>
                    <p className="text-white/90 text-lg">World-Class Amenities Await</p>
                  </div>
                </div>
                <div className="p-8 overflow-y-auto max-h-[calc(90vh-20rem)]">
                  <p className="text-gray-700 text-lg leading-relaxed mb-8">
                    Nestled on 400 pristine acres in the heart of the scenic Pocono Mountains, Pocono Mountain Villas offers an unparalleled resort experience. From the moment you arrive, you'll have access to world-class amenities including The Warehouse Tavern & Grill serving wood-fired artisan pizzas and craft drinks, the thrilling White Lightning Snow Tubing, refreshing indoor and outdoor pools, the championship 18-hole Pocono Hills Golf Course, and breathtaking mountain vistas that will leave you speechless.
                  </p>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                    <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
                      <Waves className="w-6 h-6 text-teal-600" />
                      <span className="text-gray-800 font-medium">Indoor Pool</span>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
                      <Waves className="w-6 h-6 text-teal-600" />
                      <span className="text-gray-800 font-medium">Outdoor Pool</span>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
                      <Utensils className="w-6 h-6 text-teal-600" />
                      <span className="text-gray-800 font-medium">On-Site Restaurant</span>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
                      <Snowflake className="w-6 h-6 text-teal-600" />
                      <span className="text-gray-800 font-medium">Snow Tubing</span>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
                      <Building2 className="w-6 h-6 text-teal-600" />
                      <span className="text-gray-800 font-medium">On-site Amenities</span>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
                      <Play className="w-6 h-6 text-teal-600" />
                      <span className="text-gray-800 font-medium">Mini Golf</span>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
                      <Dumbbell className="w-6 h-6 text-teal-600" />
                      <span className="text-gray-800 font-medium">Fitness Center</span>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
                      <Gamepad2 className="w-6 h-6 text-teal-600" />
                      <span className="text-gray-800 font-medium">Game Arcade</span>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
                      <Star className="w-6 h-6 text-teal-600" />
                      <span className="text-gray-800 font-medium">18-Hole Golf</span>
                    </div>
                  </div>

                  <div className="bg-teal-50 border border-teal-100 rounded-xl p-6">
                    <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                      <Star className="w-5 h-5 text-teal-600" />
                      Resort Highlights
                    </h4>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-gray-700">
                      <li className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-teal-500 rounded-full" />
                        400 acres of scenic Pocono beauty
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-teal-500 rounded-full" />
                        Year-round activities for all ages
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-teal-500 rounded-full" />
                        Championship golf course
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-teal-500 rounded-full" />
                        On-site dining and entertainment
                      </li>
                    </ul>
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </Modal>

      {/* Testimonial Lightbox */}
      <Modal
        isOpen={selectedTestimonial !== null}
        onClose={() => setSelectedTestimonial(null)}
        variant="content"
        maxWidth="max-w-lg"
      >
        {selectedTestimonial && (
          <>
            <Quote className={`absolute top-6 right-6 w-12 h-12 ${selectedTestimonial.theme === 'orange' ? 'text-orange-100' : 'text-ice-100'}`} />
            <div className="relative z-10">
              <p className="text-gray-700 text-lg md:text-xl leading-relaxed mb-8">
                "{selectedTestimonial.quote}"
              </p>
              <div className="border-t border-gray-100 pt-6">
                <p className="font-semibold text-gray-900 text-lg">{selectedTestimonial.name}</p>
                <p className="text-gray-500">{selectedTestimonial.title}</p>
              </div>
            </div>
          </>
        )}
      </Modal>

      {/* Video Modal */}
      <VideoModal
        isOpen={isVideoOpen}
        onClose={() => setIsVideoOpen(false)}
        videoUrl={videoUrl}
      />
    </>
  );
}
