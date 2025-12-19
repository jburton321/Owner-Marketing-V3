import { Gift, CreditCard, Sparkles, ShieldCheck, ArrowRight } from 'lucide-react';

interface HowItWorksSectionProps {
  onBookNow: () => void;
}

const steps = [
  {
    number: 1,
    title: 'Choose Your Bonus',
    description: 'Ice Package (snow tubing passes) or Fire Package (Caribbean cruise voucher). Both include your 4-day villa stay.',
    icon: Gift,
    accent: 'teal',
  },
  {
    number: 2,
    title: 'Submit Your $99 Deposit',
    description: 'Fully refundable. Holds your dates and secures your bonus. Our concierge contacts you within 48 hours.',
    icon: CreditCard,
    accent: 'orange',
  },
  {
    number: 3,
    title: 'Show Up & Enjoy',
    description: 'Pack your snow gear or flip-flops. Your One-Bedroom villa with fireplace is waiting.',
    icon: Sparkles,
    accent: 'teal',
  },
];

export default function HowItWorksSection({ onBookNow }: HowItWorksSectionProps) {
  return (
    <section className="py-20 md:py-28 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-teal-50 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl opacity-60" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-50 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl opacity-60" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-teal-600 font-semibold tracking-wide uppercase text-sm mb-3">Simple Process</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Three simple steps to your unforgettable Pocono Mountain getaway
          </p>
        </div>

        <div className="relative">
          <div className="hidden md:block absolute top-24 left-[16.67%] right-[16.67%] h-0.5">
            <div className="h-full bg-gradient-to-r from-teal-200 via-orange-200 to-teal-200 rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 lg:gap-10 mb-16">
            {steps.map((step) => {
              const Icon = step.icon;
              const isTeal = step.accent === 'teal';

              return (
                <div key={step.number} className="relative group">
                  <div className="flex flex-col items-center text-center">
                    <div className="relative mb-6">
                      <div className={`w-20 h-20 rounded-2xl flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110 ${
                        isTeal
                          ? 'bg-gradient-to-br from-teal-500 to-teal-600'
                          : 'bg-gradient-to-br from-orange-500 to-orange-600'
                      }`}>
                        <Icon className="w-9 h-9 text-white" />
                      </div>
                      <div className={`absolute -bottom-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white shadow-md ${
                        isTeal ? 'bg-teal-700' : 'bg-orange-700'
                      }`}>
                        {step.number}
                      </div>
                    </div>

                    <h3 className="text-gray-900 font-bold text-xl mb-3">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 text-base leading-relaxed max-w-xs">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-gradient-to-r from-slate-50 to-slate-100 border border-slate-200 rounded-2xl p-6 sm:p-8 mb-10 max-w-3xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <div className="w-14 h-14 bg-teal-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-8 h-8 text-teal-600" />
            </div>
            <div className="text-center sm:text-left">
              <p className="text-xl sm:text-2xl font-bold text-gray-900 mb-1">
                No fine print surprises
              </p>
              <p className="text-gray-600">
                Just a great vacation. Travel anytime through March 31, 2026 with no blackout dates.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center">
          <button
            onClick={onBookNow}
            className="group w-full sm:w-auto bg-orange-600 text-white px-10 py-4 rounded-xl text-lg font-bold hover:bg-orange-700 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center gap-3"
          >
            <span>BOOK NOW</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <p className="text-gray-500 text-sm mt-4">
            Your Refundable Deposit Today: <span className="font-bold text-orange-600">$99 Only</span>
          </p>
        </div>
      </div>
    </section>
  );
}
