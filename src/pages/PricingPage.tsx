import { useState } from 'react';
import PricingCard from '../components/PricingCard';
import CtaBand from '../components/CtaBand';

export default function PricingPage() {
  const [isYearly, setIsYearly] = useState(false);

  const pricingTiers = [
    {
      name: 'Starter Lite',
      monthlyPrice: 120,
      yearlyPrice: 1224,
      features: [
        '24/7 AI Voice Receptionist',
        'Pay-per-use minutes ($0.13/min)',
        'Appointment booking',
        'Call transcripts',
        'Basic CRM integration',
        '1 business location',
      ],
    },
    {
      name: 'Essentials',
      monthlyPrice: 249,
      yearlyPrice: 2544,
      features: [
        'Everything in Starter Lite',
        '500 included minutes/month',
        'Missed-call recovery',
        'Lead qualification',
        'SMS notifications',
        'Advanced reporting',
      ],
    },
    {
      name: 'Growth Unlimited',
      monthlyPrice: 349,
      yearlyPrice: 3564,
      highlighted: true,
      features: [
        'Everything in Essentials',
        'UNLIMITED minutes',
        'CRM Sync (Salesforce, HubSpot)',
        'Advanced call routing',
        'Custom workflows',
        'Priority support',
      ],
    },
    {
      name: 'Elite Unlimited',
      monthlyPrice: 549,
      yearlyPrice: 5604,
      features: [
        'Everything in Growth',
        'AI Website Chat Agent',
        'Multiple AI agents (Sales + Support)',
        'Custom call flows & scripts',
        'Dedicated account manager',
        'Advanced analytics dashboard',
        'White-label options',
      ],
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-navy via-primary-blue to-primary-navy text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto mb-8">
            Choose the plan that fits your business. No hidden fees. Cancel anytime.
          </p>

          {/* Bonus Banner */}
          <div className="inline-block bg-cta-gold text-primary-navy px-8 py-4 rounded-xl font-bold text-lg mb-8 animate-pulse">
            ✨ Limited-Time Bonus: $300 Setup Fee Waived ✨
          </div>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4 mb-4">
            <span className={`text-lg font-semibold ${!isYearly ? 'text-neon-blue' : 'text-gray-300'}`}>
              Monthly
            </span>
            <button
              onClick={() => setIsYearly(!isYearly)}
              className={`relative w-16 h-8 rounded-full transition-colors ${
                isYearly ? 'bg-neon-blue' : 'bg-gray-400'
              }`}
              aria-label="Toggle billing period"
            >
              <span
                className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform ${
                  isYearly ? 'transform translate-x-8' : ''
                }`}
              />
            </button>
            <span className={`text-lg font-semibold ${isYearly ? 'text-neon-blue' : 'text-gray-300'}`}>
              Yearly
            </span>
          </div>
          {isYearly && (
            <p className="text-green-300 font-semibold">Save up to 15% with yearly billing!</p>
          )}
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 bg-bg-slate">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {pricingTiers.map((tier) => (
              <PricingCard
                key={tier.name}
                name={tier.name}
                monthlyPrice={tier.monthlyPrice}
                yearlyPrice={tier.yearlyPrice}
                isYearly={isYearly}
                features={tier.features}
                highlighted={tier.highlighted}
              />
            ))}
          </div>

          {/* Additional Info */}
          <div className="max-w-4xl mx-auto mt-16 text-center">
            <p className="text-lg text-gray-700 mb-4">
              All plans include 1 business location.
            </p>
            <p className="text-lg font-semibold text-primary-navy">
              Additional locations: <span className="text-primary-blue">$99/month</span> per location
            </p>
          </div>
        </div>
      </section>

      {/* Feature Comparison */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-primary-navy">
            Compare All Features
          </h2>

          <div className="max-w-6xl mx-auto overflow-x-auto">
            <table className="w-full bg-white rounded-2xl shadow-glow overflow-hidden">
              <thead>
                <tr className="bg-primary-navy text-white">
                  <th className="px-6 py-4 text-left font-bold">Feature</th>
                  <th className="px-6 py-4 text-center font-bold">Starter</th>
                  <th className="px-6 py-4 text-center font-bold">Essentials</th>
                  <th className="px-6 py-4 text-center font-bold">Growth</th>
                  <th className="px-6 py-4 text-center font-bold">Elite</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-200">
                  <td className="px-6 py-4 font-medium">24/7 AI Receptionist</td>
                  <td className="px-6 py-4 text-center text-green-600 text-xl">✓</td>
                  <td className="px-6 py-4 text-center text-green-600 text-xl">✓</td>
                  <td className="px-6 py-4 text-center text-green-600 text-xl">✓</td>
                  <td className="px-6 py-4 text-center text-green-600 text-xl">✓</td>
                </tr>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <td className="px-6 py-4 font-medium">Call Minutes</td>
                  <td className="px-6 py-4 text-center">Pay-per-use</td>
                  <td className="px-6 py-4 text-center">500/mo</td>
                  <td className="px-6 py-4 text-center font-bold text-green-600">Unlimited</td>
                  <td className="px-6 py-4 text-center font-bold text-green-600">Unlimited</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="px-6 py-4 font-medium">Appointment Booking</td>
                  <td className="px-6 py-4 text-center text-green-600 text-xl">✓</td>
                  <td className="px-6 py-4 text-center text-green-600 text-xl">✓</td>
                  <td className="px-6 py-4 text-center text-green-600 text-xl">✓</td>
                  <td className="px-6 py-4 text-center text-green-600 text-xl">✓</td>
                </tr>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <td className="px-6 py-4 font-medium">Missed-Call Recovery</td>
                  <td className="px-6 py-4 text-center text-gray-400">–</td>
                  <td className="px-6 py-4 text-center text-green-600 text-xl">✓</td>
                  <td className="px-6 py-4 text-center text-green-600 text-xl">✓</td>
                  <td className="px-6 py-4 text-center text-green-600 text-xl">✓</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="px-6 py-4 font-medium">CRM Integration</td>
                  <td className="px-6 py-4 text-center">Basic</td>
                  <td className="px-6 py-4 text-center">Basic</td>
                  <td className="px-6 py-4 text-center">Advanced</td>
                  <td className="px-6 py-4 text-center">Advanced</td>
                </tr>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <td className="px-6 py-4 font-medium">AI Website Chat</td>
                  <td className="px-6 py-4 text-center text-gray-400">–</td>
                  <td className="px-6 py-4 text-center text-gray-400">–</td>
                  <td className="px-6 py-4 text-center text-gray-400">–</td>
                  <td className="px-6 py-4 text-center text-green-600 text-xl">✓</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="px-6 py-4 font-medium">Custom Call Flows</td>
                  <td className="px-6 py-4 text-center text-gray-400">–</td>
                  <td className="px-6 py-4 text-center text-gray-400">–</td>
                  <td className="px-6 py-4 text-center text-green-600 text-xl">✓</td>
                  <td className="px-6 py-4 text-center text-green-600 text-xl">✓</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="px-6 py-4 font-medium">Dedicated Support</td>
                  <td className="px-6 py-4 text-center">Email</td>
                  <td className="px-6 py-4 text-center">Priority</td>
                  <td className="px-6 py-4 text-center">Priority</td>
                  <td className="px-6 py-4 text-center font-bold text-green-600">Dedicated</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-bg-slate">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-primary-navy">
            Pricing Questions
          </h2>
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="bg-white p-8 rounded-xl shadow-glow">
              <h3 className="text-xl font-bold mb-3 text-primary-navy">
                Can I switch plans later?
              </h3>
              <p className="text-gray-700">
                Yes! You can upgrade or downgrade your plan at any time. Changes take effect on your next billing cycle.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-glow">
              <h3 className="text-xl font-bold mb-3 text-primary-navy">
                What happens if I exceed my minutes?
              </h3>
              <p className="text-gray-700">
                On Starter Lite and Essentials plans, additional minutes are billed at $0.13/min. Growth and Elite plans have unlimited minutes.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-glow">
              <h3 className="text-xl font-bold mb-3 text-primary-navy">
                Is there a contract or commitment?
              </h3>
              <p className="text-gray-700">
                No contracts required. You can cancel anytime with no penalties. Yearly plans are billed upfront but offer significant savings.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-glow">
              <h3 className="text-xl font-bold mb-3 text-primary-navy">
                Do you offer a trial or demo?
              </h3>
              <p className="text-gray-700">
                Yes! Book a free demo to see Elite Agent Hub in action and we'll customize it for your business.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Band */}
      <CtaBand
        title="Ready to Stop Losing Customers?"
        subtitle="Start protecting your revenue today."
        buttonText="Book Your Free Demo"
        buttonLink="/book-demo"
        variant="blue"
      />
    </div>
  );
}
