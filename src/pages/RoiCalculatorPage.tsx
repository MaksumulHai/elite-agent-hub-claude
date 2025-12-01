import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function RoiCalculatorPage() {
  const [missedCallsPerDay, setMissedCallsPerDay] = useState(5);
  const [avgJobValue, setAvgJobValue] = useState(150);
  const [missRate] = useState(0.28);
  const [noCallbackRate] = useState(0.85);

  // Calculations
  const actualMissedCalls = missedCallsPerDay * missRate;
  const lostCustomers = actualMissedCalls * noCallbackRate;
  const dailyLoss = lostCustomers * avgJobValue;
  const monthlyLoss = dailyLoss * 30;
  const yearlyLoss = dailyLoss * 365;

  // Savings with Elite Agent Hub (assuming Growth plan at $349/mo)
  const planCost = 349;
  const monthlySavings = monthlyLoss - planCost;
  const yearlySavings = yearlyLoss - (planCost * 12);
  const roi = ((monthlySavings * 12) / (planCost * 12)) * 100;

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-navy via-primary-blue to-primary-navy text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
            ROI Calculator
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
            See exactly how much revenue you're losing to missed calls — and how much you could save with Elite Agent Hub.
          </p>
        </div>
      </section>

      {/* Calculator Section */}
      <section className="py-20 bg-bg-slate">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Input Section */}
              <div className="bg-white p-8 rounded-2xl shadow-glow">
                <h2 className="text-3xl font-bold mb-8 text-primary-navy">
                  Your Business Details
                </h2>

                <div className="space-y-6">
                  <div>
                    <label className="block text-lg font-semibold mb-3 text-gray-700">
                      How many calls do you receive per day?
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={missedCallsPerDay}
                      onChange={(e) => setMissedCallsPerDay(Number(e.target.value))}
                      className="w-full px-6 py-4 text-2xl font-bold border-2 border-primary-blue rounded-xl focus:outline-none focus:ring-4 focus:ring-neon-blue transition-all"
                    />
                    <p className="text-sm text-gray-500 mt-2">
                      Average small business receives 10-50 calls/day
                    </p>
                  </div>

                  <div>
                    <label className="block text-lg font-semibold mb-3 text-gray-700">
                      What's your average job/sale value?
                    </label>
                    <div className="relative">
                      <span className="absolute left-6 top-1/2 transform -translate-y-1/2 text-2xl font-bold text-gray-500">
                        $
                      </span>
                      <input
                        type="number"
                        min="1"
                        value={avgJobValue}
                        onChange={(e) => setAvgJobValue(Number(e.target.value))}
                        className="w-full pl-12 pr-6 py-4 text-2xl font-bold border-2 border-primary-blue rounded-xl focus:outline-none focus:ring-4 focus:ring-neon-blue transition-all"
                      />
                    </div>
                    <p className="text-sm text-gray-500 mt-2">
                      Industry average: $150-$500
                    </p>
                  </div>

                  <div className="bg-blue-50 p-6 rounded-xl">
                    <h3 className="font-bold text-primary-navy mb-3">Industry Assumptions:</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li>• <span className="font-semibold">28%</span> of calls go to voicemail</li>
                      <li>• <span className="font-semibold">85%</span> of callers don't call back</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Results Section */}
              <div className="space-y-6">
                <div className="bg-gradient-to-br from-red-600 to-red-500 text-white p-8 rounded-2xl shadow-glow-strong">
                  <h2 className="text-2xl font-bold mb-6">Lost Revenue</h2>
                  <div className="space-y-4">
                    <div className="border-b border-red-300 pb-4">
                      <p className="text-lg mb-2">Daily Loss</p>
                      <p className="text-4xl font-extrabold">{formatCurrency(dailyLoss)}</p>
                    </div>
                    <div className="border-b border-red-300 pb-4">
                      <p className="text-lg mb-2">Monthly Loss</p>
                      <p className="text-4xl font-extrabold">{formatCurrency(monthlyLoss)}</p>
                    </div>
                    <div>
                      <p className="text-lg mb-2">Yearly Loss</p>
                      <p className="text-5xl font-extrabold">{formatCurrency(yearlyLoss)}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-green-600 to-green-500 text-white p-8 rounded-2xl shadow-glow-strong">
                  <h2 className="text-2xl font-bold mb-6">With Elite Agent Hub</h2>
                  <div className="space-y-4">
                    <div className="border-b border-green-300 pb-4">
                      <p className="text-lg mb-2">Monthly Investment</p>
                      <p className="text-3xl font-extrabold">{formatCurrency(planCost)}</p>
                    </div>
                    <div className="border-b border-green-300 pb-4">
                      <p className="text-lg mb-2">Monthly Net Savings</p>
                      <p className="text-4xl font-extrabold">{formatCurrency(monthlySavings)}</p>
                    </div>
                    <div className="border-b border-green-300 pb-4">
                      <p className="text-lg mb-2">Yearly Net Savings</p>
                      <p className="text-5xl font-extrabold">{formatCurrency(yearlySavings)}</p>
                    </div>
                    <div className="bg-white text-green-700 p-4 rounded-lg">
                      <p className="text-lg font-semibold mb-1">Return on Investment</p>
                      <p className="text-4xl font-extrabold">{roi.toFixed(0)}%</p>
                    </div>
                  </div>
                </div>

                <div className="bg-primary-navy text-white p-6 rounded-xl text-center">
                  <p className="text-xl font-bold mb-4">
                    You could save {formatCurrency(monthlySavings)} per month
                  </p>
                  <Link
                    to="/book-demo"
                    className="inline-block bg-cta-gold text-primary-navy px-10 py-4 rounded-xl font-bold text-lg hover:shadow-glow-strong hover:scale-110 transition-all duration-300"
                  >
                    Book a Free Demo
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Breakdown Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-primary-navy">
              How We Calculate Your Lost Revenue
            </h2>

            <div className="space-y-8">
              <div className="bg-gray-50 p-8 rounded-xl border-l-4 border-primary-blue">
                <h3 className="text-2xl font-bold mb-4 text-primary-navy">Step 1: Missed Calls</h3>
                <p className="text-lg text-gray-700 mb-2">
                  <span className="font-semibold">{missedCallsPerDay} calls/day</span> × <span className="font-semibold">28% miss rate</span> = <span className="font-bold text-primary-blue">{actualMissedCalls.toFixed(1)} missed calls/day</span>
                </p>
                <p className="text-gray-600">
                  Industry data shows 28% of calls go to voicemail during business hours.
                </p>
              </div>

              <div className="bg-gray-50 p-8 rounded-xl border-l-4 border-primary-blue">
                <h3 className="text-2xl font-bold mb-4 text-primary-navy">Step 2: Lost Customers</h3>
                <p className="text-lg text-gray-700 mb-2">
                  <span className="font-semibold">{actualMissedCalls.toFixed(1)} missed calls</span> × <span className="font-semibold">85% no callback rate</span> = <span className="font-bold text-red-600">{lostCustomers.toFixed(1)} lost customers/day</span>
                </p>
                <p className="text-gray-600">
                  85% of people who reach voicemail never call back.
                </p>
              </div>

              <div className="bg-gray-50 p-8 rounded-xl border-l-4 border-primary-blue">
                <h3 className="text-2xl font-bold mb-4 text-primary-navy">Step 3: Revenue Impact</h3>
                <p className="text-lg text-gray-700 mb-2">
                  <span className="font-semibold">{lostCustomers.toFixed(1)} lost customers</span> × <span className="font-semibold">${avgJobValue} avg value</span> = <span className="font-bold text-red-600">{formatCurrency(dailyLoss)}/day</span>
                </p>
                <p className="text-gray-600">
                  Each lost customer represents real revenue walking to your competitor.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-bg-slate">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-primary-navy">
            Stop the Revenue Leak Today
          </h2>
          <p className="text-xl text-gray-700 mb-12 max-w-3xl mx-auto">
            Elite Agent Hub pays for itself by capturing just a fraction of the calls you're currently missing.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              to="/book-demo"
              className="bg-cta-gold text-primary-navy px-12 py-6 rounded-xl font-bold text-xl hover:shadow-glow-strong hover:scale-110 transition-all duration-300"
            >
              Book a Demo
            </Link>
            <Link
              to="/pricing"
              className="bg-primary-blue text-white px-12 py-6 rounded-xl font-bold text-xl hover:shadow-glow-strong hover:scale-110 transition-all duration-300"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
