import { useState } from 'react';
import { MapPin, Ship, Clock, Users, Waves, Anchor, Sun, Palmtree, Sparkles, Home, Plus, ChevronDown, Quote, Globe, Play } from 'lucide-react';
import VideoModal from '../components/VideoModal';
import Modal from '../components/Modal';

interface CruiseBonusPageProps {
  onBookNow: () => void;
}

type DestinationKey = 'bahamas' | 'mexico' | 'caribbean' | null;

interface Testimonial {
  quote: string;
  name: string;
  title: string;
  theme: 'orange' | 'teal';
}

const testimonials: Testimonial[] = [
  {
    quote: "I've been an owner for almost 20 years and have stayed at these villas every year. The cruise voucher was an incredible bonus!",
    name: "Theresa G.",
    title: "Vacation Owners",
    theme: "orange"
  },
  {
    quote: "Going to PMV gives my husband & I a moment to disconnect from the fast pace of life & truly enjoy ourselves. Adding a cruise made it even better.",
    name: "Kellen O.",
    title: "Vacation Owners",
    theme: "teal"
  },
  {
    quote: "We have been going for 30 years!!! So many fun traditions have been celebrated here. The cruise package was the cherry on top!",
    name: "Alida Rizzo",
    title: "Vacation Owners",
    theme: "orange"
  },
  {
    quote: "As an owner of an exploria timeshare in Orlando, I had the privilege to stay a few nights at their pocono resort. The Fire Package cruise bonus was amazing. Highly recommend!",
    name: "Tylar Young",
    title: "Vacation Owners",
    theme: "teal"
  },
  {
    quote: "I have been an Owner for many years and it is always a pleasure to spend time in the Villas. The cruise voucher made our vacation even more special.",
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

const destinations = {
  bahamas: {
    title: 'The Bahamas',
    subtitle: 'Crystal Clear Waters',
    image: 'https://images.pexels.com/photos/1174732/pexels-photo-1174732.jpeg?auto=compress&cs=tinysrgb&w=1200',
    badge: 'Crystal Waters',
    badgeIcon: 'waves',
    description: 'Crystal-clear turquoise waters and pristine white-sand beaches await you in the Bahamas. Experience world-class snorkeling in vibrant coral reefs teeming with tropical fish, lounge under swaying palm trees on secluded beaches, and explore charming island towns with colorful colonial architecture.',
    highlights: [
      'World-famous clear turquoise waters',
      'Pristine white-sand beaches',
      'Vibrant coral reef snorkeling',
      'Charming Nassau downtown'
    ]
  },
  mexico: {
    title: 'Mexico',
    subtitle: 'Mayan Ruins & Culture',
    image: 'https://images.pexels.com/photos/1450340/pexels-photo-1450340.jpeg?auto=compress&cs=tinysrgb&w=1200',
    badge: 'Ancient Wonders',
    badgeIcon: 'mappin',
    description: 'Discover the vibrant culture and stunning coastal beauty of Mexico. Explore the ancient Mayan ruins of Cozumel, relax on the stunning beaches of the Riviera Maya, swim in magical cenotes hidden in the jungle, and savor authentic Mexican cuisine from street tacos to fine dining.',
    highlights: [
      'Ancient Mayan ruins & history',
      'Stunning Riviera Maya beaches',
      'Magical cenote swimming',
      'Authentic Mexican cuisine'
    ]
  },
  caribbean: {
    title: 'Western Caribbean',
    subtitle: 'Island Hopping Adventure',
    image: 'https://images.pexels.com/photos/1078983/pexels-photo-1078983.jpeg?auto=compress&cs=tinysrgb&w=1200',
    badge: 'Island Hopping',
    badgeIcon: 'palmtree',
    description: 'Embark on the ultimate island-hopping adventure through the Western Caribbean. Experience Jamaica\'s laid-back vibes and reggae rhythms, walk the famous Seven Mile Beach in Grand Cayman, and explore the lush tropical jungles of Belize or Honduras.',
    highlights: [
      'Jamaica\'s legendary beaches',
      'Grand Cayman\'s Seven Mile Beach',
      'Lush jungle adventures',
      'Diverse island cultures'
    ]
  }
};

export default function CruiseBonusPage({ onBookNow }: CruiseBonusPageProps) {
  const [destinationLightbox, setDestinationLightbox] = useState<DestinationKey>(null);
  const [selectedTestimonial, setSelectedTestimonial] = useState<Testimonial | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <>
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
               5-DAY CARIBBEAN CRUISE VOUCHER
              </h1>
              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                Dreaming of warmer weather? We're turning up the heat with a massive bonus perk. When you book this owner-exclusive Poconos stay and select the Fire Package, you'll receive a 5-Day/4-Night Complimentary Cruise Vacation for Two Adults. This isn't just a discount, it's a full second vacation to use after your visit to the Pocono Mountain Villas.
              </p>
              <div>
                <div className="flex flex-col sm:flex-row gap-4 justify-center sm:justify-start items-center mb-3">
                  <button
                    onClick={onBookNow}
                    className="w-full sm:w-auto bg-orange-600 text-white px-10 py-4 rounded-xl text-lg font-bold hover:bg-orange-700 transition-all transform hover:scale-105 shadow-lg"
                  >
                    CHOOSE FIRE PACKAGE
                  </button>
                  <button
                    onClick={() => setIsVideoOpen(true)}
                    className="w-full sm:w-auto bg-transparent border-2 border-teal-600 text-teal-600 p-4 rounded-xl hover:bg-teal-600/10 transition-all flex items-center justify-center"
                    aria-label="Watch video"
                  >
                    <Play size={24} fill="currentColor" />
                  </button>
                </div>
                <p className="text-gray-500 text-sm">
                  Your Refundable Deposit Today: <span className="font-bold text-orange-600">$99 Only</span>
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://jonburtondesign.com/Fire-Ice/images/HOME/Cruise.png"
                alt="Cruise ship sailing in the Caribbean"
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-teal-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-6">
            <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
              <div className="flex flex-col items-center text-center">
                <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center mb-3">
                  <Home className="w-7 h-7 text-white" />
                </div>
                <p className="text-white font-semibold text-lg">3-Night Villa Stay</p>
                <p className="text-white/70 text-sm">Valued at $856</p>
              </div>

              <div className="flex items-center justify-center">
                <Plus className="w-10 h-10 text-orange-500" />
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center mb-3">
                  <Ship className="w-7 h-7 text-white" />
                </div>
                <p className="text-white font-semibold text-lg">5-Day Cruise Voucher</p>
                <p className="text-white/70 text-sm">Valued at $1,975</p>
              </div>
            </div>

            <div className="hidden lg:block w-px h-24 bg-white/20"></div>
            <div className="lg:hidden w-full h-px bg-white/20"></div>

            <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-10 lg:gap-12">
              <div className="text-center">
                <p className="text-white/70 text-sm line-through mb-1">Total Value: $2,831</p>
                <p className="text-white text-3xl sm:text-4xl font-bold">Your Price: $99</p>
                <p className="text-white/70 text-sm mt-1">Refundable Deposit</p>
              </div>

              <button
                onClick={onBookNow}
                className="bg-orange-600 text-white px-8 py-4 rounded-lg text-lg font-bold hover:bg-orange-700 transition-all transform hover:scale-105 shadow-lg whitespace-nowrap"
              >
                Claim Fire Package
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Three Stunning Destinations
            </h2>
            <p className="text-lg md:text-xl text-gray-700 font-light">
              Choose Your Caribbean Paradise
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-10 mb-16">
            <div
              onClick={() => setDestinationLightbox('bahamas')}
              className="group bg-white rounded-2xl shadow-xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 cursor-pointer"
            >
              <div className="relative h-72 overflow-hidden">
                <img
                  src={destinations.bahamas.image}
                  alt="The Bahamas"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center gap-2 bg-teal-600 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                    <Waves className="w-4 h-4" />
                    {destinations.bahamas.badge}
                  </span>
                </div>
                <div className="absolute bottom-4 left-6 right-6">
                  <h3 className="text-3xl font-bold text-white mb-1 drop-shadow-lg">{destinations.bahamas.title}</h3>
                  <p className="text-white text-sm drop-shadow-md">{destinations.bahamas.subtitle}</p>
                </div>
              </div>
              <div className="p-8">
                <p className="text-gray-700 leading-relaxed mb-6">
                  Crystal-clear turquoise waters and pristine white-sand beaches. World-class snorkeling in vibrant coral reefs.
                </p>
                <div className="flex flex-wrap gap-3">
                  <span className="inline-flex items-center gap-1.5 text-sm text-gray-600 bg-slate-100 px-3 py-1.5 rounded-full">
                    <Waves className="w-4 h-4 text-teal-600" />
                    Snorkeling
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm text-gray-600 bg-slate-100 px-3 py-1.5 rounded-full">
                    <Sun className="w-4 h-4 text-teal-600" />
                    Beaches
                  </span>
                </div>
              </div>
            </div>

            <div
              onClick={() => setDestinationLightbox('mexico')}
              className="group bg-white rounded-2xl shadow-xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 cursor-pointer"
            >
              <div className="relative h-72 overflow-hidden">
                <img
                  src={destinations.mexico.image}
                  alt="Mexico"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center gap-2 bg-orange-600 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                    <MapPin className="w-4 h-4" />
                    {destinations.mexico.badge}
                  </span>
                </div>
                <div className="absolute bottom-4 left-6 right-6">
                  <h3 className="text-3xl font-bold text-white mb-1 drop-shadow-lg">{destinations.mexico.title}</h3>
                  <p className="text-white text-sm drop-shadow-md">{destinations.mexico.subtitle}</p>
                </div>
              </div>
              <div className="p-8">
                <p className="text-gray-700 leading-relaxed mb-6">
                  Discover vibrant culture and coastal beauty. Ancient Mayan ruins of Cozumel and stunning beaches.
                </p>
                <div className="flex flex-wrap gap-3">
                  <span className="inline-flex items-center gap-1.5 text-sm text-gray-600 bg-slate-100 px-3 py-1.5 rounded-full">
                    <MapPin className="w-4 h-4 text-teal-600" />
                    Ruins
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm text-gray-600 bg-slate-100 px-3 py-1.5 rounded-full">
                    <Globe className="w-4 h-4 text-teal-600" />
                    Culture
                  </span>
                </div>
              </div>
            </div>

            <div
              onClick={() => setDestinationLightbox('caribbean')}
              className="group bg-white rounded-2xl shadow-xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 cursor-pointer"
            >
              <div className="relative h-72 overflow-hidden">
                <img
                  src={destinations.caribbean.image}
                  alt="Western Caribbean"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center gap-2 bg-teal-600 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                    <Palmtree className="w-4 h-4" />
                    {destinations.caribbean.badge}
                  </span>
                </div>
                <div className="absolute bottom-4 left-6 right-6">
                  <h3 className="text-3xl font-bold text-white mb-1 drop-shadow-lg">{destinations.caribbean.title}</h3>
                  <p className="text-white text-sm drop-shadow-md">{destinations.caribbean.subtitle}</p>
                </div>
              </div>
              <div className="p-8">
                <p className="text-gray-700 leading-relaxed mb-6">
                  Ultimate island-hopping adventure. Jamaica's vibes, Grand Cayman's Seven Mile Beach.
                </p>
                <div className="flex flex-wrap gap-3">
                  <span className="inline-flex items-center gap-1.5 text-sm text-gray-600 bg-slate-100 px-3 py-1.5 rounded-full">
                    <Palmtree className="w-4 h-4 text-teal-600" />
                    Islands
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm text-gray-600 bg-slate-100 px-3 py-1.5 rounded-full">
                    <Sparkles className="w-4 h-4 text-teal-600" />
                    Adventure
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center">
            <div className="flex flex-col sm:flex-row justify-center gap-4 w-full sm:w-auto px-4 sm:px-0">
              <button
                onClick={onBookNow}
                className="w-full sm:w-64 bg-orange-600 text-white py-4 rounded-lg text-lg font-bold hover:bg-orange-700 transition-all transform hover:scale-105 shadow-xl"
              >
                CHOOSE FIRE PACKAGE
              </button>
            </div>
            <p className="text-gray-500 text-sm mt-3">
              Your Refundable Deposit Today: <span className="font-bold text-orange-600">$99 Only</span>
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <p className="text-sm font-medium tracking-widest text-gray-400 uppercase mb-4">
                Full Transparency
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-8 leading-tight">
                Why is this package only $99?
              </h2>
              <div className="space-y-6">
                <p className="text-lg text-gray-600 leading-relaxed">
                  We believe the best way to show you the value of ownership is to let you experience it firsthand.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  In exchange for this exclusive rate (saving you over $2,700), you simply agree to attend a fun, 90-minute resort preview presentation during your stay.
                </p>
                <p className="text-lg text-gray-900 font-medium">
                  There is no obligation to buy—just an obligation to have fun.
                </p>
              </div>
              <div className="mt-10 pt-8 border-t border-gray-100">
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-3">
                    <div className="w-10 h-10 rounded-full bg-teal-600 flex items-center justify-center text-white text-sm font-semibold ring-2 ring-white">2</div>
                    <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center ring-2 ring-white">
                      <Users className="w-5 h-5 text-gray-600" />
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm">
                    <span className="font-semibold text-gray-900">2 adults included</span> on cruise voucher
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src="https://jonburtondesign.com/Fire-Ice/images/Accommodations/LivingRoom.webp"
                    alt="Your Mountain Base"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <p className="absolute bottom-4 left-4 text-white font-semibold text-lg drop-shadow-lg">Your Mountain Base</p>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src="https://jonburtondesign.com/Fire-Ice/images/HOME/Cruise.png"
                    alt="Your Ocean Escape"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <p className="absolute bottom-4 left-4 text-white font-semibold text-lg drop-shadow-lg">Your Ocean Escape</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sm font-medium tracking-widest text-teal-600 uppercase mb-4">
              Included With Your Cruise
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-teal-800">
              5-Day Caribbean Cruise Voucher
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            <div className="flex items-start gap-4 p-6 bg-white rounded-xl border border-gray-100">
              <div className="w-10 h-10 rounded-lg bg-teal-600 flex items-center justify-center flex-shrink-0">
                <Ship className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-semibold text-teal-800">5-Day/4-Night Cruise</p>
                <p className="text-sm text-gray-600 mt-1">For two adults</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-6 bg-white rounded-xl border border-gray-100">
              <div className="w-10 h-10 rounded-lg bg-orange-600 flex items-center justify-center flex-shrink-0">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-semibold text-teal-800">3 Destinations</p>
                <p className="text-sm text-gray-600 mt-1">Bahamas, Mexico, or Caribbean</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-6 bg-white rounded-xl border border-gray-100">
              <div className="w-10 h-10 rounded-lg bg-teal-600 flex items-center justify-center flex-shrink-0">
                <Anchor className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-semibold text-teal-800">Premium Cruise Lines</p>
                <p className="text-sm text-gray-600 mt-1">Carnival, Celebrity, or MSC</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-6 bg-white rounded-xl border border-gray-100">
              <div className="w-10 h-10 rounded-lg bg-orange-600 flex items-center justify-center flex-shrink-0">
                <Home className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-semibold text-teal-800">Stateroom Included</p>
                <p className="text-sm text-gray-600 mt-1">Comfortable accommodations</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-6 bg-white rounded-xl border border-gray-100">
              <div className="w-10 h-10 rounded-lg bg-teal-600 flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-semibold text-teal-800">All Meals & Entertainment</p>
                <p className="text-sm text-gray-600 mt-1">Everything onboard included</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-6 bg-white rounded-xl border border-gray-100">
              <div className="w-10 h-10 rounded-lg bg-orange-600 flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-semibold text-teal-800">Flexible Scheduling</p>
                <p className="text-sm text-gray-600 mt-1">Redeem on your schedule</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center">
            <button
              onClick={onBookNow}
              className="bg-orange-600 text-white px-10 py-4 rounded-lg text-lg font-semibold hover:bg-orange-700 transition-colors"
            >
              Choose Fire Package
            </button>
            <p className="text-gray-600 text-sm mt-4">
              Refundable deposit: <span className="font-semibold text-orange-600">$99</span>
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-12">
            Destinations
          </h2>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="flex flex-col bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow">
              <div className="h-56 overflow-hidden">
                <img
                  src="https://jonburtondesign.com/Fire-Ice/images/Things%20to%20Do/Cruise%201.png"
                  alt="Bahamas crystal clear water"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="h-1 bg-orange-500"></div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-teal-800 mb-3">Bahamas</h3>
                <p className="text-slate-600 leading-relaxed">
                  Crystal-clear turquoise waters and pristine white-sand beaches await.
                </p>
              </div>
            </div>

            <div className="flex flex-col bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow">
              <div className="h-56 overflow-hidden">
                <img
                  src="https://jonburtondesign.com/Fire-Ice/images/Things%20to%20Do/Cruise%202.png"
                  alt="Mexico Mayan ruins"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="h-1 bg-orange-500"></div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-teal-800 mb-3">Mexico</h3>
                <p className="text-slate-600 leading-relaxed">
                  Ancient Mayan ruins and stunning coastal beauty of Cozumel.
                </p>
              </div>
            </div>

            <div className="flex flex-col bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow">
              <div className="h-56 overflow-hidden">
                <img
                  src="https://jonburtondesign.com/Fire-Ice/images/Things%20to%20Do/Cruise%203.png"
                  alt="Western Caribbean tropical island"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="h-1 bg-orange-500"></div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-teal-800 mb-3">Western Caribbean</h3>
                <p className="text-slate-600 leading-relaxed">
                  Island-hopping adventure through tropical paradise.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              What Guests Are Saying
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
                <Quote className={`absolute top-4 sm:top-6 right-4 sm:right-6 w-8 h-8 sm:w-10 sm:h-10 ${testimonial.theme === 'orange' ? 'text-orange-100' : 'text-teal-100'}`} />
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
                question: 'Is the $99 really refundable?',
                answer: 'Yes, 100% refundable. You receive a $100 Visa Gift card or cash equivalent immediately after your resort preview.'
              },
              {
                question: 'What cruise lines are included?',
                answer: 'You can sail on Carnival, Celebrity, or MSC Cruise Lines. All are premium cruise experiences with excellent service and amenities.'
              },
              {
                question: 'Are port fees included?',
                answer: 'Port taxes and fees are not included. They typically run $150-$250 per person additional, paid at time of cruise booking.'
              },
              {
                question: 'Can we choose our dates later?',
                answer: 'Absolutely. You have flexibility to redeem on your schedule. Advance booking is recommended due to availability.'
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

      <section className="relative py-16 sm:py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://jonburtondesign.com/Fire-Ice/images/Things%20to%20Do/Cruise%205.png"
            alt="Caribbean cruise"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-teal-900/80" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to Set Sail?
          </h2>
          <p className="text-lg text-white/90 mb-10 max-w-2xl mx-auto">
            Select the Fire Package when you book your Poconos getaway and this $1,975 cruise voucher is yours.
          </p>
          <button
            onClick={onBookNow}
            className="w-full sm:w-64 bg-orange-600 text-white py-4 rounded-lg text-lg font-bold hover:bg-orange-700 transition-all transform hover:scale-105 shadow-lg"
          >
            CHOOSE FIRE PACKAGE
          </button>
          <p className="text-white/70 text-sm mt-3">
            Your Refundable Deposit Today: <span className="font-bold text-orange-400">$99 Only</span>
          </p>
          <p className="text-sm text-white/70 mt-4">
            Flexible scheduling | Book now, pick dates later | 100% refundable deposit
          </p>
        </div>
      </section>

      <Modal
        isOpen={destinationLightbox !== null}
        onClose={() => setDestinationLightbox(null)}
        variant="content"
        maxWidth="max-w-4xl"
      >
        {destinationLightbox && (
          <div className="max-h-[85vh] overflow-hidden">
            <div className="relative h-64 md:h-80">
              <img
                src={destinations[destinationLightbox].image}
                alt={destinations[destinationLightbox].title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-8 right-8">
                <div className="flex items-center gap-3 mb-2">
                  <div className={`p-2 rounded-lg ${destinationLightbox === 'mexico' ? 'bg-orange-600' : 'bg-teal-600'}`}>
                    {destinationLightbox === 'bahamas' && <Waves className="w-6 h-6 text-white" />}
                    {destinationLightbox === 'mexico' && <MapPin className="w-6 h-6 text-white" />}
                    {destinationLightbox === 'caribbean' && <Palmtree className="w-6 h-6 text-white" />}
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold text-white drop-shadow-lg">
                    {destinations[destinationLightbox].title}
                  </h3>
                </div>
                <p className="text-white/90 text-lg">{destinations[destinationLightbox].subtitle}</p>
              </div>
            </div>
            <div className="p-8 overflow-y-auto max-h-[calc(90vh-20rem)]">
              <p className="text-gray-700 text-lg leading-relaxed mb-8">
                {destinations[destinationLightbox].description}
              </p>

              <div className="bg-teal-50 border border-teal-100 rounded-xl p-6">
                <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <Sun className="w-5 h-5 text-teal-600" />
                  Destination Highlights
                </h4>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-gray-700">
                  {destinations[destinationLightbox].highlights.map((highlight, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-teal-500 rounded-full" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </Modal>

      <Modal
        isOpen={selectedTestimonial !== null}
        onClose={() => setSelectedTestimonial(null)}
        variant="content"
        maxWidth="max-w-lg"
      >
        {selectedTestimonial && (
          <>
            <Quote className={`absolute top-6 right-6 w-10 h-10 sm:w-12 sm:h-12 ${selectedTestimonial.theme === 'orange' ? 'text-orange-100' : 'text-teal-100'}`} />
            <div className="relative z-10">
              <p className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed mb-6 sm:mb-8">
                "{selectedTestimonial.quote}"
              </p>
              <div className="border-t border-gray-100 pt-4 sm:pt-6">
                <p className="text-base sm:text-lg font-semibold text-gray-900">{selectedTestimonial.name}</p>
                <p className="text-sm sm:text-base text-gray-500">{selectedTestimonial.title}</p>
              </div>
            </div>
          </>
        )}
      </Modal>

      <VideoModal
        isOpen={isVideoOpen}
        onClose={() => setIsVideoOpen(false)}
        videoUrl="https://www.youtube.com/embed/PLACEHOLDER_VIDEO_ID"
      />
    </>
  );
}
