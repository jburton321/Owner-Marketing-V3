import { useState, useEffect } from 'react';
import { Utensils, Mountain, Trees, TrainFront, ShoppingBag, Snowflake, X, MapPin, Clock, ExternalLink } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface BentoItem {
  id: number;
  icon: LucideIcon;
  title: string;
  text: string;
  image: string;
  className: string;
  details: {
    description: string;
    location: string;
    hours?: string;
    highlights: string[];
  };
}

const bentoItems: BentoItem[] = [
  {
    id: 1,
    icon: Utensils,
    title: 'Warehouse Tavern & Grill',
    text: 'On-site dining with wood-fired pizza, juicy burgers, and craft drinks.',
    image: 'https://jonburtondesign.com/Fire-Ice/images/Things%20to%20Do/warehouse%20tavern%20%26%20grill.png',
    className: 'md:col-span-2',
    details: {
      description: 'Experience the perfect blend of rustic charm and modern cuisine at our on-site restaurant. The Warehouse Tavern & Grill features a wood-fired oven producing artisan pizzas, juicy hand-crafted burgers, fresh salads, and an impressive selection of craft beers and signature cocktails.',
      location: 'On-site at Fire & Ice Resort',
      hours: 'Daily 11am - 10pm',
      highlights: ['Wood-fired artisan pizzas', 'Craft beer selection', 'Family-friendly atmosphere', 'Outdoor patio seating'],
    },
  },
  {
    id: 2,
    icon: Mountain,
    title: 'Shawnee Mountain',
    text: 'Family-friendly skiing and snowboarding, 20 minutes away.',
    image: 'https://jonburtondesign.com/Fire-Ice/images/Things%20to%20Do/Shawnee%20Mountain.png',
    className: 'md:row-span-2',
    details: {
      description: 'Shawnee Mountain Ski Area offers 23 trails across 125 acres of skiable terrain, perfect for beginners and intermediate skiers. With state-of-the-art snowmaking covering 100% of trails and a variety of terrain parks, it\'s the ideal destination for winter family fun.',
      location: '401 Hollow Rd, East Stroudsburg, PA',
      hours: 'Seasonal - Check website for current hours',
      highlights: ['23 ski trails', 'Ski & snowboard lessons', 'Equipment rentals', 'Night skiing available'],
    },
  },
  {
    id: 3,
    icon: Trees,
    title: 'Delaware Water Gap',
    text: 'Stunning hiking trails, frozen waterfalls, scenic overlooks.',
    image: 'https://jonburtondesign.com/Fire-Ice/images/Things%20to%20Do/delaware%20water%20gap.png',
    className: '',
    details: {
      description: 'The Delaware Water Gap National Recreation Area spans 70,000 acres along 40 miles of the Delaware River. In winter, discover frozen waterfalls, snow-covered trails, and breathtaking vistas. Popular spots include Dingmans Falls, Mount Tammany, and Raymondskill Falls.',
      location: 'Delaware Water Gap, PA',
      highlights: ['70,000 acres of wilderness', 'Frozen waterfall viewing', 'Scenic overlooks', 'Wildlife watching'],
    },
  },
  {
    id: 4,
    icon: TrainFront,
    title: 'Lehigh Gorge Scenic Railway',
    text: 'Vintage train ride through snow-draped mountains.',
    image: 'https://jonburtondesign.com/Fire-Ice/images/Things%20to%20Do/Lehigh%20Gorge%20Scenic%20Railway.png',
    className: '',
    details: {
      description: 'Step back in time aboard vintage coaches as you journey through the spectacular Lehigh Gorge. The 16-mile round trip takes you along the Lehigh River, past stunning rock formations, through dense forests, and offers unforgettable views of the Pocono Mountains blanketed in snow.',
      location: 'Jim Thorpe, PA',
      hours: 'Seasonal schedules - Reservations recommended',
      highlights: ['16-mile scenic journey', 'Vintage train coaches', 'Narrated tours', 'Special holiday trains'],
    },
  },
  {
    id: 5,
    icon: ShoppingBag,
    title: 'The Crossings Premium Outlets',
    text: 'Over 100 brand-name stores in nearby Tannersville.',
    image: 'https://jonburtondesign.com/Fire-Ice/images/Things%20to%20Do/The%20Crossings%20Premium%20Outlets.png',
    className: 'md:col-span-2',
    details: {
      description: 'Shop till you drop at The Crossings Premium Outlets featuring over 100 designer and brand-name stores. Find incredible deals at Coach, Nike, Michael Kors, Kate Spade, and many more. The outdoor shopping center also features several dining options for a break between stores.',
      location: '1000 Premium Outlets Dr, Tannersville, PA',
      hours: 'Mon-Sat 10am-9pm, Sun 10am-7pm',
      highlights: ['100+ brand-name stores', 'Up to 65% off retail', 'Dining options', 'Covered walkways'],
    },
  },
  {
    id: 6,
    icon: Snowflake,
    title: 'Camelback Lodge Ice Skating',
    text: 'Outdoor skating under twinkling lights.',
    image: 'https://jonburtondesign.com/Fire-Ice/images/Things%20to%20Do/Camelback%20Lodge%20Ice%20Skating.png',
    className: '',
    details: {
      description: 'Glide across the ice at Camelback Resort\'s outdoor skating rink surrounded by the beautiful Pocono Mountains. Perfect for a romantic evening or family fun, the rink features twinkling lights, music, and a cozy fire pit nearby for warming up with hot cocoa.',
      location: 'Camelback Resort, Tannersville, PA',
      hours: 'Seasonal - Evening sessions available',
      highlights: ['Outdoor mountain setting', 'Skate rentals available', 'Fire pits nearby', 'Hot cocoa station'],
    },
  },
];

interface LightboxProps {
  item: BentoItem;
  onClose: () => void;
}

function Lightbox({ item, onClose }: LightboxProps) {
  const IconComponent = item.icon;

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 safe-bottom safe-top"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
      <div
        className="relative bg-white rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/50 hover:bg-black/70 text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="relative h-56 md:h-72">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <div className="absolute bottom-4 left-6 right-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-white/20 backdrop-blur-sm rounded-lg">
                <IconComponent className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-white drop-shadow-lg">
                {item.title}
              </h3>
            </div>
          </div>
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(90vh-18rem)]">
          <p className="text-gray-700 leading-relaxed mb-6">
            {item.details.description}
          </p>

          <div className="space-y-3 mb-6">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-teal-600 mt-0.5 flex-shrink-0" />
              <span className="text-gray-600">{item.details.location}</span>
            </div>
            {item.details.hours && (
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-teal-600 mt-0.5 flex-shrink-0" />
                <span className="text-gray-600">{item.details.hours}</span>
              </div>
            )}
          </div>

          <div className="bg-gray-50 rounded-xl p-4">
            <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <ExternalLink className="w-4 h-4" />
              Highlights
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {item.details.highlights.map((highlight, index) => (
                <li key={index} className="flex items-center gap-2 text-gray-600">
                  <span className="w-1.5 h-1.5 bg-teal-500 rounded-full flex-shrink-0" />
                  {highlight}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ExplorePoconosBento() {
  const [selectedItem, setSelectedItem] = useState<BentoItem | null>(null);

  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Explore the Poconos
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Discover world-class dining, outdoor adventures, and relaxation just minutes from your villa.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
          {bentoItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.id}
                onClick={() => setSelectedItem(item)}
                className={`group relative rounded-2xl overflow-hidden cursor-pointer ${item.className} ${
                  item.id === 2 ? 'min-h-[280px] md:min-h-[400px]' : 'min-h-[200px] md:min-h-[200px]'
                }`}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{ backgroundImage: `url(${item.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6 z-10">
                  <div className="flex items-center gap-2 mb-2">
                    <IconComponent className="w-5 h-5 text-white drop-shadow-md" />
                    <h3 className="text-lg md:text-xl font-bold text-white drop-shadow-md">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm md:text-base text-white/90 leading-relaxed">
                    {item.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {selectedItem && (
        <Lightbox item={selectedItem} onClose={() => setSelectedItem(null)} />
      )}
    </section>
  );
}
