import { useState } from 'react';
import { ChevronLeft, ChevronRight, Moon, TreePine, CalendarCheck, Snowflake, Ship, Gift, RotateCcw, Check, Sparkles, Building2 } from 'lucide-react';
import { Link } from 'react-router-dom';

interface OfferShowcaseSectionProps {
  onBookNow: () => void;
}

export default function OfferShowcaseSection({ onBookNow }: OfferShowcaseSectionProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);

  const showcaseImages = [
    { src: 'https://jonburtondesign.com/Fire-Ice/images/Accommodations/Resort-Exterior.png', label: 'Resort Exterior' },
    { src: 'https://jonburtondesign.com/Fire-Ice/images/Accommodations/LivingRoom.webp', label: 'Living Room' },
    { src: 'https://jonburtondesign.com/Fire-Ice/images/Accommodations/bedroom1.webp', label: 'Master Bedroom' },
    { src: 'https://jonburtondesign.com/Fire-Ice/images/Accommodations/kitchen.webp', label: 'Full Kitchen' },
    { src: 'https://jonburtondesign.com/Fire-Ice/images/Accommodations/bathroom1.webp', label: 'Spa Bathroom' },
    { src: 'https://jonburtondesign.com/Fire-Ice/images/Accommodations/bathroom2.webp', label: 'Whirlpool Tub' },
  ];

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev === 0 ? showcaseImages.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % showcaseImages.length);
  };

  const packageInclusions = [
    { icon: Moon, title: '4 Days / 3 Nights', desc: 'Tree Top Villa with fireplace', value: '$796' },
    { icon: Building2, title: 'On-site Amenities', desc: 'Pools, on-site dining, & winter amenities available at the resort', value: '$200' },
    { icon: CalendarCheck, title: 'No Blackout Dates', desc: 'Valid through March 2026', value: 'Priceless' },
    { icon: Gift, title: 'Bonus Adventure', desc: 'Tubing or Cruise voucher', value: 'Up to $1,975' },
    { icon: RotateCcw, title: '100% Refundable', desc: 'Get your $99 back', value: 'Risk-Free' },
  ];

  return (
    <section className="bg-[#F9FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 bg-teal-50 text-teal-700 px-4 py-2 rounded-full text-sm font-medium mb-4 sm:mb-6">
            <Sparkles className="w-4 h-4" />
            <span>Owner Promotion</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-3 sm:mb-4 px-4">
            One Price. <span className="text-teal-600">Everything</span> Included.
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Your mountain getaway comes with your choice of bonus adventure.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-5 lg:gap-6 mb-12 sm:mb-16">
          {packageInclusions.map((item, idx) => (
            <div
              key={idx}
              onMouseEnter={() => setHoveredFeature(idx)}
              onMouseLeave={() => setHoveredFeature(null)}
              className={`relative bg-white rounded-2xl p-5 sm:p-6 border-2 transition-all duration-300 cursor-default ${
                hoveredFeature === idx
                  ? 'border-teal-500 shadow-xl shadow-teal-500/10 -translate-y-1'
                  : 'border-gray-100 shadow-sm'
              }`}
            >
              <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center mb-3 sm:mb-4 transition-colors ${
                hoveredFeature === idx ? 'bg-teal-600' : 'bg-teal-50'
              }`}>
                <item.icon className={`w-6 h-6 sm:w-7 sm:h-7 transition-colors ${
                  hoveredFeature === idx ? 'text-white' : 'text-teal-600'
                }`} />
              </div>
              <h3 className="font-bold text-gray-900 text-base sm:text-lg mb-1 leading-tight">{item.title}</h3>
              <p className="text-gray-500 text-xs sm:text-sm mb-2 sm:mb-3 leading-snug">{item.desc}</p>
              <div className={`text-sm font-semibold transition-colors ${
                hoveredFeature === idx ? 'text-teal-600' : 'text-gray-400'
              }`}>
                {item.value}
              </div>
              {hoveredFeature === idx && (
                <div className="absolute top-4 right-4 w-6 h-6 bg-teal-500 rounded-full flex items-center justify-center">
                  <Check className="w-4 h-4 text-white" />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 items-start">
          <div className="relative">
            <div className="relative aspect-[4/3] rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl">
              <img
                src={showcaseImages[currentSlide].src}
                alt={showcaseImages[currentSlide].label}
                className="w-full h-full object-cover transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

              <div className="absolute bottom-3 left-3 right-3 sm:bottom-6 sm:left-6 sm:right-6 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-2 sm:gap-0">
                <div className="bg-white/95 backdrop-blur-sm rounded-xl px-3 py-2 sm:px-4 sm:py-3">
                  <p className="text-gray-900 font-semibold text-sm sm:text-base">{showcaseImages[currentSlide].label}</p>
                  <p className="text-gray-500 text-xs sm:text-sm">{currentSlide + 1} of {showcaseImages.length}</p>
                </div>
                <div className="flex gap-2 self-end sm:self-auto">
                  <button
                    onClick={handlePrev}
                    className="w-10 h-10 sm:w-12 sm:h-12 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 text-gray-700" />
                  </button>
                  <button
                    onClick={handleNext}
                    className="w-10 h-10 sm:w-12 sm:h-12 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors"
                  >
                    <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-gray-700" />
                  </button>
                </div>
              </div>
            </div>

            <div className="flex gap-2 sm:gap-3 mt-4 sm:mt-6 overflow-x-auto pb-2 px-1 scrollbar-hide">
              {showcaseImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`flex-shrink-0 rounded-lg overflow-hidden transition-all ${
                    currentSlide === idx
                      ? 'ring-2 ring-teal-600 ring-offset-2 opacity-100'
                      : 'opacity-60 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img.src}
                    alt={img.label}
                    className="w-24 sm:w-32 aspect-[4/3] object-cover"
                  />
                </button>
              ))}
            </div>

            <div className="flex gap-2 justify-center mt-4">
              <button
                onClick={handlePrev}
                className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-5 h-5 text-gray-700" />
              </button>
              <button
                onClick={handleNext}
                className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-5 h-5 text-gray-700" />
              </button>
            </div>
          </div>

          <div>
            <div className="bg-white rounded-2xl sm:rounded-3xl shadow-xl overflow-hidden">
              <div className="bg-gradient-to-r from-[#0E5E58] to-[#0E827A] p-5 sm:p-6 text-white">
                <p className="text-teal-200 text-xs sm:text-sm font-medium mb-1">Your Refundable Deposit Today:</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl sm:text-4xl md:text-5xl font-bold">$99</span>
                  <span className="text-teal-200 text-xs sm:text-sm">
                    <span className="line-through">$3,950</span> Retail
                  </span>
                </div>
              </div>

              <div className="p-5 sm:p-6 space-y-3 sm:space-y-4">
                <div className="flex items-center gap-2 sm:gap-3 py-2 sm:py-3 border-b border-gray-100">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 bg-teal-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Moon className="w-4 h-4 sm:w-5 sm:h-5 text-teal-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 text-sm sm:text-base">4-Day/3-Night Villa Stay</p>
                  </div>
                  <p className="text-gray-500 text-xs sm:text-sm whitespace-nowrap">$796 value</p>
                </div>

                <div className="flex items-center gap-2 sm:gap-3 py-2 sm:py-3 border-b border-gray-100">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 bg-teal-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Building2 className="w-4 h-4 sm:w-5 sm:h-5 text-teal-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 text-sm sm:text-base">On-site Amenities</p>
                  </div>
                  <p className="text-gray-500 text-xs sm:text-sm whitespace-nowrap">$200 value</p>
                </div>

                <div className="flex items-center gap-2 sm:gap-3 py-2 sm:py-3 border-b border-gray-100">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 bg-orange-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Ship className="w-4 h-4 sm:w-5 sm:h-5 text-orange-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 text-sm sm:text-base">5-Day Cruise Voucher</p>
                    <p className="text-xs text-gray-400">OR 4 Snow Tubing Passes</p>
                  </div>
                  <p className="text-gray-500 text-xs sm:text-sm whitespace-nowrap">Up to $1,975</p>
                </div>

                <div className="bg-amber-50 rounded-xl p-3 sm:p-4 flex items-center gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-amber-400 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-lg sm:text-xl font-bold text-white">$</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-gray-900 font-bold text-base sm:text-lg">Your Refundable Deposit Today</p>
                    <p className="text-gray-600 text-xs sm:text-sm">Refundable after Owner Update</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl sm:text-3xl font-bold text-amber-600">$99</p>
                  </div>
                </div>

                <button
                  onClick={onBookNow}
                  className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 sm:py-4 rounded-xl transition-all shadow-lg shadow-orange-600/20 hover:shadow-xl hover:shadow-orange-600/30 text-base sm:text-lg"
                >
                  Reserve Your Getaway
                </button>

                <p className="text-center text-gray-500 text-xs sm:text-sm pt-1">
                  No credit card required. Pay $99 to lock in your dates.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-2 sm:mb-3 px-4">
              Choose Your Bonus Adventure
            </h3>
            <p className="text-gray-600 text-base sm:text-lg px-4">Select your preferred experience when you book</p>
          </div>

          <div className="relative grid md:grid-cols-2 gap-5 sm:gap-6">
            <div className="hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
              <div className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center border-2 border-gray-100">
                <span className="text-gray-600 font-bold text-sm">OR</span>
              </div>
            </div>

            <Link
              to="/cruise-bonus"
              className="group relative bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl sm:rounded-3xl p-6 sm:p-8 text-white overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-orange-500/25 hover:-translate-y-1"
            >
              <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/4" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/4" />

              <div className="relative">
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <div className="px-3 py-1 bg-white/20 rounded-full text-xs font-bold uppercase tracking-wider">
                    Fire Package
                  </div>
                  <div className="px-3 py-1 bg-amber-400 text-gray-900 rounded-full text-xs font-bold">
                    Most Popular
                  </div>
                </div>

                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform">
                  <Ship className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
                </div>

                <h4 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2">5-Day Caribbean Cruise</h4>
                <p className="text-orange-100 mb-6 text-sm sm:text-base">Cruise for two to the Caribbean</p>

                <div className="flex items-center justify-center pt-4 border-t border-white/20">
                  <div className="flex items-center gap-2 text-white font-medium group-hover:gap-3 transition-all text-sm sm:text-base">
                    <span className="hidden sm:inline">Learn More</span>
                    <span className="sm:hidden">More</span>
                    <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                </div>
              </div>
            </Link>

            <div className="md:hidden flex justify-center -my-1">
              <div className="w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center border-2 border-gray-100">
                <span className="text-gray-600 font-bold text-xs">OR</span>
              </div>
            </div>

            <Link
              to="/snow-tubing"
              className="group relative bg-gradient-to-br from-[#0E827A] to-[#0A5F59] rounded-2xl sm:rounded-3xl p-6 sm:p-8 text-white overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-teal-500/25 hover:-translate-y-1"
            >
              <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/4" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/4" />

              <div className="relative">
                <div className="flex items-center gap-2 mb-4">
                  <div className="px-3 py-1 bg-white/20 rounded-full text-xs font-bold uppercase tracking-wider">
                    Ice Package
                  </div>
                </div>

                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform">
                  <Snowflake className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
                </div>

                <h4 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2">4 Snow Tubing Passes</h4>
                <p className="text-teal-100 mb-6 text-sm sm:text-base">White Lightning Tubing right on-site at the resort</p>

                <div className="flex items-center justify-center pt-4 border-t border-white/20">
                  <div className="flex items-center gap-2 text-white font-medium group-hover:gap-3 transition-all text-sm sm:text-base">
                    <span className="hidden sm:inline">Learn More</span>
                    <span className="sm:hidden">More</span>
                    <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
