import { Link } from 'react-router-dom';
import StatCard from '../components/StatCard';
import CtaBand from '../components/CtaBand';

export default function HardFactsPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-red-600 via-red-500 to-orange-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-6xl md:text-7xl text-center underline font-extrabold mb-8">
            The Hard Truth About Missed Calls
          </h1>
          <p className="text-2xl md:text-3xl font-semibold max-w-4xl mx-auto">
            Here are the real statistics every business owner must know.
          </p>
        </div>
      </section>

      {/* Statistics Grid */}
      <section className="py-20 bg-bg-slate">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
            <StatCard
              stat="62%"
              description="of customers will NOT leave a voicemail"
            />
            <StatCard
              stat="85%"
              description="never call back after hitting voicemail"
            />
            <StatCard
              stat="20-35%"
              description="missed calls for local businesses"
            />
            <StatCard
              stat="10-15s"
              description="Half expect an answer in 10-15 seconds"
            />
            <StatCard
              stat="34%"
              description="feel negatively after voicemail"
            />
            <StatCard
              stat="$500-$1,200"
              description="1 missed customer = $500-$1,200 lost"
            />
          </div>
        </div>
      </section>

      {/* Threat Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <p className="text-5xl md:text-6xl font-extrabold underline text-red-500 drop-shadow-lg max-w-5xl mx-auto leading-tight">
            The customer you attracted — they get the sale.
          </p>
          <p className="text-2xl md:text-3xl text-gray-700 mt-12 max-w-4xl mx-auto">
            While you're busy or after hours, your competitor is answering their phone and winning your customers.
          </p>
        </div>
      </section>

      {/* AI vs Human Comparison */}
      <section className="py-20 bg-bg-slate">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-primary-navy">
            AI Receptionist vs Human Receptionist
          </h2>

          <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-glow overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-primary-navy text-white">
                    <th className="px-6 py-6 text-left text-xl font-bold">Feature</th>
                    <th className="px-6 py-6 text-center text-xl font-bold">AI Receptionist</th>
                    <th className="px-6 py-6 text-center text-xl font-bold">Human Receptionist</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-6 py-6 font-semibold text-lg">Works 24/7</td>
                    <td className="px-6 py-6 text-center">
                      <span className="inline-block bg-green-100 text-green-800 px-4 py-2 rounded-lg font-bold text-2xl">
                        ✓
                      </span>
                    </td>
                    <td className="px-6 py-6 text-center">
                      <span className="inline-block bg-red-100 text-red-800 px-4 py-2 rounded-lg font-bold text-2xl">
                        ✗
                      </span>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-6 py-6 font-semibold text-lg">Never Misses Calls</td>
                    <td className="px-6 py-6 text-center">
                      <span className="inline-block bg-green-100 text-green-800 px-4 py-2 rounded-lg font-bold text-2xl">
                        ✓
                      </span>
                    </td>
                    <td className="px-6 py-6 text-center">
                      <span className="inline-block bg-red-100 text-red-800 px-4 py-2 rounded-lg font-bold text-2xl">
                        ✗
                      </span>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-6 py-6 font-semibold text-lg">Handles Multiple Calls</td>
                    <td className="px-6 py-6 text-center">
                      <span className="inline-block bg-green-100 text-green-800 px-4 py-2 rounded-lg font-bold text-2xl">
                        ✓
                      </span>
                    </td>
                    <td className="px-6 py-6 text-center">
                      <span className="inline-block bg-red-100 text-red-800 px-4 py-2 rounded-lg font-bold text-2xl">
                        ✗
                      </span>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-6 py-6 font-semibold text-lg">No Mood Swings</td>
                    <td className="px-6 py-6 text-center">
                      <span className="inline-block bg-green-100 text-green-800 px-4 py-2 rounded-lg font-bold text-2xl">
                        ✓
                      </span>
                    </td>
                    <td className="px-6 py-6 text-center">
                      <span className="inline-block bg-red-100 text-red-800 px-4 py-2 rounded-lg font-bold text-2xl">
                        ✗
                      </span>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-6 py-6 font-semibold text-lg">No Sick Days</td>
                    <td className="px-6 py-6 text-center">
                      <span className="inline-block bg-green-100 text-green-800 px-4 py-2 rounded-lg font-bold text-2xl">
                        ✓
                      </span>
                    </td>
                    <td className="px-6 py-6 text-center">
                      <span className="inline-block bg-red-100 text-red-800 px-4 py-2 rounded-lg font-bold text-2xl">
                        ✗
                      </span>
                    </td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-6 py-6 font-bold text-xl">Monthly Cost</td>
                    <td className="px-6 py-6 text-center">
                      <span className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg font-bold text-2xl">
                        $97-$349
                      </span>
                    </td>
                    <td className="px-6 py-6 text-center">
                      <span className="inline-block bg-red-600 text-white px-6 py-3 rounded-lg font-bold text-2xl">
                        $2,800-$4,000
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="text-center mt-16">
            <p className="text-3xl font-bold text-primary-navy mb-8">
              The Choice is Clear.
            </p>
            <Link
              to="/pricing"
              className="inline-block bg-cta-gold text-primary-navy px-12 py-6 rounded-xl font-bold text-xl hover:shadow-glow-strong hover:scale-110 transition-all duration-300"
            >
              See Pricing
            </Link>
          </div>
        </div>
      </section>

      {/* Real Impact Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-primary-navy">
            The Real Impact on Your Business
          </h2>
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="bg-red-50 border-l-4 border-red-500 p-8 rounded-lg">
              <h3 className="text-2xl font-bold text-red-700 mb-4">
                Without Elite Agent Hub
              </h3>
              <ul className="space-y-3 text-lg text-gray-700">
                <li>• Miss 20-35% of incoming calls</li>
                <li>• Lose 85% of callers who hit voicemail</li>
                <li>• Pay $2,800-$4,000/month for human staff</li>
                <li>• Limited to business hours only</li>
                <li>• Can only handle one call at a time</li>
              </ul>
            </div>

            <div className="bg-green-50 border-l-4 border-green-500 p-8 rounded-lg">
              <h3 className="text-2xl font-bold text-green-700 mb-4">
                With Elite Agent Hub
              </h3>
              <ul className="space-y-3 text-lg text-gray-700">
                <li>• Answer 100% of calls, 24/7/365</li>
                <li>• Never send a customer to voicemail</li>
                <li>• Pay only $97-$349/month</li>
                <li>• Available around the clock</li>
                <li>• Handle unlimited simultaneous calls</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Band */}
      <CtaBand
        title="Don't Let Another Customer Slip Away"
        subtitle="See exactly how much revenue you're losing right now."
        buttonText="Calculate Your Lost Revenue"
        buttonLink="/roi-calculator"
        variant="blue"
      />
    </div>
  );
}
