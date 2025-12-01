import { Link } from 'react-router-dom';
import StatCard from '../components/StatCard';
import CtaBand from '../components/CtaBand';

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-navy via-primary-blue to-primary-navy text-white py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/grid.svg')] opacity-10"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-6xl md:text-7xl font-extrabold mb-8 leading-tight">
            Never Miss Another Customer
            <span className="block text-neon-blue mt-4">Ever.</span>
          </h1>
          <p className="text-2xl md:text-3xl font-semibold mb-12 text-gray-200 max-w-4xl mx-auto leading-relaxed">
            Your 24/7 receptionist answers instantly, booking appointments,
            handling multiple calls at once, and never has a bad day.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link
              to="/book-demo"
              className="bg-cta-gold text-primary-navy px-12 py-6 rounded-xl font-bold text-xl hover:shadow-glow-strong hover:scale-110 transition-all duration-300"
            >
              Book a Demo
            </Link>
            <Link
              to="/roi-calculator"
              className="bg-white text-primary-blue px-12 py-6 rounded-xl font-bold text-xl hover:shadow-glow-strong hover:scale-110 transition-all duration-300"
            >
              Calculate Lost Revenue
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-bg-slate">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-primary-navy">
            The Cost of Missed Calls
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <StatCard stat="62%" description="of customers won't leave a voicemail" />
            <StatCard stat="85%" description="never call back after hitting voicemail" />
            <StatCard stat="20-35%" description="of calls missed by local businesses" />
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <h2 className="text-5xl md:text-6xl font-extrabold text-red-600 mb-8 underline">
            Stop Losing Customers
          </h2>
          <p className="text-2xl md:text-3xl text-gray-700 mb-8 leading-relaxed">
            Every missed call is a customer choosing your competitor.
          </p>
          <p className="text-xl text-gray-600 leading-relaxed">
            The average missed customer is worth <span className="font-bold text-red-600">$500–$1,200</span> in lost revenue.
            How many calls did you miss this week?
          </p>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-20 bg-bg-slate">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-primary-navy">
            Elite Agent Hub: Your Solution
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            <div className="bg-white p-8 rounded-xl shadow-glow glow-hover text-center">
              <div className="text-5xl mb-4">⏰</div>
              <h3 className="text-xl font-bold mb-2 text-primary-navy">24/7 Availability</h3>
              <p className="text-gray-600">Never miss a call, day or night</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-glow glow-hover text-center">
              <div className="text-5xl mb-4">📞</div>
              <h3 className="text-xl font-bold mb-2 text-primary-navy">Unlimited Calls</h3>
              <p className="text-gray-600">Handle multiple calls simultaneously</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-glow glow-hover text-center">
              <div className="text-5xl mb-4">📅</div>
              <h3 className="text-xl font-bold mb-2 text-primary-navy">Auto Booking</h3>
              <p className="text-gray-600">Schedule appointments instantly</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-glow glow-hover text-center">
              <div className="text-5xl mb-4">💰</div>
              <h3 className="text-xl font-bold mb-2 text-primary-navy">Save Money</h3>
              <p className="text-gray-600">From $97/mo vs $3,000+ for staff</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-primary-navy">
            How It Works
          </h2>
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="flex flex-col md:flex-row items-start gap-6">
              <div className="bg-primary-blue text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold flex-shrink-0">
                1
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-3 text-primary-navy">Call Comes In</h3>
                <p className="text-lg text-gray-700">
                  Your customer calls your business number, just like always.
                </p>
              </div>
            </div>
            <div className="flex flex-col md:flex-row items-start gap-6">
              <div className="bg-primary-blue text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold flex-shrink-0">
                2
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-3 text-primary-navy">AI Answers Instantly</h3>
                <p className="text-lg text-gray-700">
                  Our AI receptionist answers in seconds, sounding natural and professional.
                </p>
              </div>
            </div>
            <div className="flex flex-col md:flex-row items-start gap-6">
              <div className="bg-primary-blue text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold flex-shrink-0">
                3
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-3 text-primary-navy">Books Appointment</h3>
                <p className="text-lg text-gray-700">
                  AI qualifies the lead, answers questions, and books them into your calendar automatically.
                </p>
              </div>
            </div>
            <div className="flex flex-col md:flex-row items-start gap-6">
              <div className="bg-primary-blue text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold flex-shrink-0">
                4
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-3 text-primary-navy">You Get Notified</h3>
                <p className="text-lg text-gray-700">
                  Receive full transcripts, recordings, and lead details instantly.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Band */}
      <CtaBand
        title="Stop losing customers to the next business on Google."
        subtitle="Protect every call before your competitor answers it."
        buttonText="Calculate Lost Revenue"
        buttonLink="/roi-calculator"
        variant="blue"
      />

      {/* Final CTA */}
      <section className="py-20 bg-bg-slate">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-primary-navy">
            Ready to Never Miss Another Customer?
          </h2>
          <p className="text-xl md:text-2xl text-gray-700 mb-12 max-w-3xl mx-auto">
            Join hundreds of businesses protecting their revenue with Elite Agent Hub.
          </p>
          <Link
            to="/book-demo"
            className="inline-block bg-cta-gold text-primary-navy px-12 py-6 rounded-xl font-bold text-xl hover:shadow-glow-strong hover:scale-110 transition-all duration-300"
          >
            Book Your Demo Now
          </Link>
        </div>
      </section>
    </div>
  );
}
