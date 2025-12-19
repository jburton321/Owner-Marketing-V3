import { useState } from 'react';
import { Flame, UtensilsCrossed, Waves, Bed, Mountain, Tv, WashingMachine, Wifi, Home, Sofa, Utensils, Star, Play, Snowflake, TreePine, Gamepad2, Dumbbell, ChevronLeft, ChevronRight, Building2 } from 'lucide-react';
import Modal from '../components/Modal';

interface AccommodationsPageProps {
  onBookNow: () => void;
}

const thingsToDo = [
  { icon: UtensilsCrossed, label: 'On-site Bar & Restaurant' },
  { icon: Star, label: 'Zipline Adventures' },
  { icon: Play, label: 'Mini Golf' },
  { icon: Snowflake, label: 'Tubing - All Year' },
  { icon: TreePine, label: 'Horseback Riding' },
  { icon: Waves, label: 'Indoor & Outdoor Pools' },
  { icon: Building2, label: 'On-site Amenities' },
  { icon: Gamepad2, label: 'Arcade' },
  { icon: Play, label: 'Playground' },
  { icon: Dumbbell, label: 'Fitness Center' },
];

const villaAmenities = [
  { icon: Bed, label: 'Queen Bed' },
  { icon: UtensilsCrossed, label: 'Dining Room' },
  { icon: Sofa, label: 'Sofa Bed' },
  { icon: Tv, label: 'Living Room' },
  { icon: Flame, label: 'Fireplace' },
  { icon: Mountain, label: 'Private Balcony' },
  { icon: Utensils, label: 'Full Kitchen' },
  { icon: Home, label: 'Sleeps 4 Guests' },
  { icon: Wifi, label: 'Free WiFi' },
  { icon: WashingMachine, label: 'Washer & Dryer' },
];

const features = [
  {
    id: 'fireplace',
    icon: Flame,
    title: 'A Warm Welcome Home',
    description: "There's nothing quite like returning to a cozy fire after a day of mountain adventures. Your One-Bedroom villa features a private electric fireplace in the living area-the perfect centerpiece for relaxing evenings, late-night conversations, or quiet mornings with a cup of coffee.",
    image: 'https://jonburtondesign.com/Fire-Ice/images/Accommodations/LivingRoom.webp',
    imageAlt: 'Cozy living room with fireplace',
  },
  {
    id: 'kitchen',
    icon: UtensilsCrossed,
    title: 'Home-Cooked Comfort',
    description: 'Skip the restaurant lines and enjoy the freedom of your own full kitchen. Equipped with a full-sized refrigerator, stove, and microwave, you have the flexibility to whip up breakfast before hitting the slopes or prepare a hearty dinner for the family.',
    image: 'https://jonburtondesign.com/Fire-Ice/images/Accommodations/kitchen.webp',
    imageAlt: 'Fully equipped kitchen',
  },
  {
    id: 'bathroom',
    icon: Waves,
    title: 'Reset and Rejuvenate',
    description: 'After a day on the tubing hill or hiking the trails, nothing soothes tired muscles like a long soak. Your One-Bedroom villa features a luxurious whirlpool tub in the bathroom-perfect for unwinding before bed.',
    image: 'https://jonburtondesign.com/Fire-Ice/images/Accommodations/bathroom1.webp',
    imageAlt: 'Luxurious bathroom with whirlpool tub',
  },
  {
    id: 'bedroom',
    icon: Bed,
    title: 'Sleep Like You\'re Home',
    description: 'Your private bedroom features a plush queen bed and 1.5 bathrooms, offering a quiet retreat. The living room includes a comfortable queen sleeper sofa, ensuring up to four guests can rest easy.',
    image: 'https://jonburtondesign.com/Fire-Ice/images/Accommodations/bedroom1.webp',
    imageAlt: 'Comfortable bedroom with queen bed',
  },
  {
    id: 'view',
    icon: Mountain,
    title: 'Breathtaking Mountain Scenery',
    description: 'Step onto your private balcony and take in stunning views of the Pocono Mountains, the 18-hole golf course, and the surrounding woodland. Whether covered in winter snow or glowing in morning light, the scenery reminds you that you\'ve truly escaped.',
    image: 'https://jonburtondesign.com/Fire-Ice/images/Accommodations/Resort-Exterior.png',
    imageAlt: 'Mountain view from balcony',
  },
];

const heroAmenities = [
  { icon: Bed, label: 'Queen Bed' },
  { icon: UtensilsCrossed, label: 'Dining Room' },
  { icon: Sofa, label: 'Sofa Bed' },
  { icon: Tv, label: 'Living Room' },
  { icon: Flame, label: 'Fireplace' },
  { icon: Mountain, label: 'Private Balcony' },
  { icon: UtensilsCrossed, label: 'Full Kitchen' },
  { icon: Home, label: 'Sleeps 4 Guests' },
  { icon: Wifi, label: 'Free WiFi' },
  { icon: WashingMachine, label: 'Washer & Dryer' },
];

export default function AccommodationsPage({ onBookNow }: AccommodationsPageProps) {
  const [galleryLightboxIndex, setGalleryLightboxIndex] = useState<number | null>(null);
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);

  const galleryImages = [
    { src: 'https://jonburtondesign.com/Fire-Ice/images/Accommodations/LivingRoom.webp', label: 'Spacious Living Room' },
    { src: 'https://jonburtondesign.com/Fire-Ice/images/Accommodations/bedroom1.webp', label: 'Cozy Bedroom' },
    { src: 'https://jonburtondesign.com/Fire-Ice/images/Accommodations/kitchen.webp', label: 'Fully-Equipped Kitchen' },
    { src: 'https://jonburtondesign.com/Fire-Ice/images/Accommodations/bathroom1.webp', label: 'Modern Bathroom' },
    { src: 'https://jonburtondesign.com/Fire-Ice/images/Accommodations/bathroom2.webp', label: 'Spa-Style Bath' },
    { src: 'https://jonburtondesign.com/Fire-Ice/images/Accommodations/Resort-Exterior.png', label: 'Resort Exterior' },
  ];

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

  return (
    <div className="min-h-screen bg-white">
      <section className="relative pt-20 sm:pt-32 pb-12 sm:pb-16 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://jonburtondesign.com/Fire-Ice/images/Accommodations/Resort-Exterior.png"
            alt="Mountain cabin exterior"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden">
            <div className="grid lg:grid-cols-2">
              <div className="p-6 sm:p-8 lg:p-10">
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-6 uppercase tracking-wide leading-tight">
                  Stay in a Beautiful<br />
                  One-Bedroom "Tree Top" Villa
                </h1>

                {/* Mobile truncated text */}
                <div className="sm:hidden">
                  <p className="text-gray-600 text-sm leading-relaxed mb-3">
                    {isDescriptionExpanded
                      ? `Nestled in the rolling hills of the Pocono Mountains on 400 acres, Pocono Mountain Villas offers a warm and cozy escape for your family's vacation. Your Tree Top villa is designed to feel less like a hotel room and more like a private residence—with a spacious multi-story layout that separates living and sleeping areas. Surrounded by spectacular views of the golf course, lakes, and woodland, you'll have all the comforts of home plus access to on-site adventures like snow tubing, zip lines, a ropes course, and The Warehouse Tavern & Grill.`
                      : `Nestled in the rolling hills of the Pocono Mountains on 400 acres, Pocono Mountain Villas offers a warm and cozy escape for your family's vacation.`
                    }
                  </p>
                  <button
                    onClick={() => setIsDescriptionExpanded(!isDescriptionExpanded)}
                    className="text-[#0E827A] font-semibold text-sm hover:underline mb-5"
                  >
                    {isDescriptionExpanded ? 'Show less' : 'Read more'}
                  </button>
                </div>

                {/* Desktop full text */}
                <p className="hidden sm:block text-gray-600 text-sm sm:text-base leading-relaxed mb-8">
                  Nestled in the rolling hills of the Pocono Mountains on 400 acres, Pocono Mountain Villas offers a warm and cozy escape for your family's vacation. Your Tree Top villa is designed to feel less like a hotel room and more like a private residence—with a spacious multi-story layout that separates living and sleeping areas. Surrounded by spectacular views of the golf course, lakes, and woodland, you'll have all the comforts of home plus access to on-site adventures like snow tubing, zip lines, a ropes course, and The Warehouse Tavern & Grill.
                </p>
                <button
                  onClick={onBookNow}
                  className="w-full sm:w-64 bg-orange-600 text-white py-4 rounded-lg text-lg font-bold hover:bg-orange-700 transition-all transform hover:scale-105 shadow-lg mt-3 sm:mt-0"
                >
                  BOOK NOW
                </button>
                <p className="text-gray-500 text-sm mt-3">
                  Your Refundable Deposit Today: <span className="font-bold text-[#0E827A]">$99 Only</span>
                </p>
              </div>

              <div className="flex flex-col bg-white/40 backdrop-blur-lg border-l border-white/30 p-6 sm:p-8 lg:p-10">
                <div className="mb-6 sm:mb-8">
                  <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                    One-Bedroom Villa
                  </h3>
                  <div className="h-1 w-20 bg-orange-500 rounded-full"></div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 sm:gap-y-6 gap-x-6 sm:gap-x-8">
                  {heroAmenities.map((amenity, index) => {
                    const IconComponent = amenity.icon;
                    return (
                      <div key={index} className="flex items-center space-x-4 group">
                        <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center group-hover:bg-orange-100 transition-colors">
                          <IconComponent className="w-6 h-6 text-orange-500" />
                        </div>
                        <span className="text-gray-800 font-medium">{amenity.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white overflow-hidden">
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

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center mt-12">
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
        </div>
      </section>

      <section className="py-8 sm:py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            const isReversed = index % 2 !== 0;

            return (
              <div
                key={feature.id}
                className={`flex flex-col ${isReversed ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-8 lg:gap-12 py-12 sm:py-16 ${
                  index !== features.length - 1 ? 'border-b border-gray-100' : ''
                }`}
              >
                <div className="w-full lg:w-1/2">
                  <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl group">
                    <img
                      src={feature.image}
                      alt={feature.imageAlt}
                      className="w-full h-64 sm:h-80 lg:h-96 object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                  </div>
                </div>

                <div className="w-full lg:w-1/2 text-center lg:text-left">
                  <div className={`inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 bg-teal-100 rounded-2xl mb-4 sm:mb-6 ${isReversed ? 'lg:ml-0' : ''}`}>
                    <IconComponent className="w-7 h-7 sm:w-8 sm:h-8 text-teal-700" />
                  </div>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">
                    {feature.title}
                  </h2>
                  <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-6">
                    {feature.description}
                  </p>
                  <div className="flex flex-col items-center lg:items-start">
                    <button
                      onClick={onBookNow}
                      className="w-full sm:w-64 bg-orange-600 text-white py-3 rounded-lg text-sm sm:text-base font-bold hover:bg-orange-700 transition-all transform hover:scale-105 shadow-lg"
                    >
                      BOOK NOW
                    </button>
                    <p className="text-gray-500 text-xs mt-2">
                      Your Refundable Deposit Today: <span className="font-bold text-orange-600">$99 Only</span>
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="py-16 sm:py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <div className="mb-6 sm:mb-8">
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                  Things To Do
                </h3>
                <div className="h-1 w-20 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full"></div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 sm:gap-y-6 gap-x-6 sm:gap-x-8">
                {thingsToDo.map((item, index) => {
                  const IconComponent = item.icon;
                  return (
                    <div key={index} className="flex items-center space-x-4 group">
                      <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center group-hover:bg-teal-100 transition-colors">
                        <IconComponent className="w-6 h-6 text-teal-600" />
                      </div>
                      <span className="text-gray-800 font-medium">{item.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="mb-6 sm:mb-8">
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                  One-Bedroom Villa
                </h3>
                <div className="h-1 w-20 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full"></div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 sm:gap-y-6 gap-x-6 sm:gap-x-8">
                {villaAmenities.map((item, index) => {
                  const IconComponent = item.icon;
                  return (
                    <div key={index} className="flex items-center space-x-4 group">
                      <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center group-hover:bg-orange-100 transition-colors">
                        <IconComponent className="w-6 h-6 text-orange-600" />
                      </div>
                      <span className="text-gray-800 font-medium">{item.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center mt-16">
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
        </div>
      </section>

      <section className="relative py-16 sm:py-20 md:py-28 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(https://jonburtondesign.com/Fire-Ice/images/HOME/Hero-Image.png)' }}
        />
        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4 md:mb-6 drop-shadow-lg">
            Ready to Book Your Villa?
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-white/90 mb-6 sm:mb-8 md:mb-10 max-w-2xl mx-auto drop-shadow-md">
            Secure your 4-day/3-night Tree Top villa stay with a $99 refundable deposit. No blackout dates through March 2026.
          </p>
          <button
            onClick={onBookNow}
            className="w-full sm:w-64 bg-orange-600 text-white py-4 sm:py-5 rounded-lg text-base sm:text-lg font-bold hover:bg-orange-700 transition-all transform hover:scale-105 shadow-xl mb-4 sm:mb-6"
          >
            BOOK NOW
          </button>
          <p className="text-xs sm:text-sm md:text-base text-white/90 drop-shadow-md">
            Your Refundable Deposit Today: <span className="font-bold text-white">$99 Only</span>
          </p>
        </div>
      </section>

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
              className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 transition-colors z-10 bg-black/50 backdrop-blur-sm rounded-full p-2 sm:p-3 hover:bg-black/70 min-h-[44px] min-w-[44px] flex items-center justify-center"
            >
              <ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                handleNextImage();
              }}
              className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 transition-colors z-10 bg-black/50 backdrop-blur-sm rounded-full p-2 sm:p-3 hover:bg-black/70 min-h-[44px] min-w-[44px] flex items-center justify-center"
            >
              <ChevronRight className="w-6 h-6 sm:w-8 sm:h-8" />
            </button>

            <div className="relative w-full">
              <img
                src={galleryImages[galleryLightboxIndex].src}
                alt={galleryImages[galleryLightboxIndex].label}
                className="w-full h-auto max-h-[85vh] object-contain rounded-xl shadow-2xl"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 sm:p-6 rounded-b-xl">
                <p className="text-white text-base sm:text-xl font-semibold text-center">{galleryImages[galleryLightboxIndex].label}</p>
                <p className="text-white/70 text-xs sm:text-sm text-center mt-1">{galleryLightboxIndex + 1} / {galleryImages.length}</p>
              </div>
            </div>
          </>
        )}
      </Modal>
    </div>
  );
}
