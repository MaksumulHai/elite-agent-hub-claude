import { Link } from 'react-router-dom';
import CtaBand from '../components/CtaBand';

export default function HowItWorksPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-navy via-primary-blue to-primary-navy text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
            How Elite Agent Hub Works
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
            Your 24/7 AI receptionist that never sleeps, never has a bad day, and never misses a call.
          </p>
        </div>
      </section>

      {/* Main Process */}
      <section className="py-20 bg-bg-slate">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-primary-navy">
            The Simple Process
          </h2>

          <div className="max-w-5xl mx-auto space-y-16">
            {/* Step 1 */}
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="bg-primary-blue text-white w-24 h-24 rounded-full flex items-center justify-center text-4xl font-extrabold flex-shrink-0 shadow-glow-strong">
                1
              </div>
              <div className="flex-grow bg-white p-8 rounded-2xl shadow-glow glow-hover">
                <h3 className="text-3xl font-bold mb-4 text-primary-navy">Customer Calls Your Business</h3>
                <p className="text-xl text-gray-700 leading-relaxed">
                  Your customer dials your business number, just like always. Nothing changes from their perspective — they simply expect to speak with someone about your services.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="bg-primary-blue text-white w-24 h-24 rounded-full flex items-center justify-center text-4xl font-extrabold flex-shrink-0 shadow-glow-strong">
                2
              </div>
              <div className="flex-grow bg-white p-8 rounded-2xl shadow-glow glow-hover">
                <h3 className="text-3xl font-bold mb-4 text-primary-navy">AI Answers Instantly</h3>
                <p className="text-xl text-gray-700 leading-relaxed">
                  Within 2-3 seconds, Elite Agent Hub's AI receptionist answers the call with a natural, professional greeting. The AI sounds completely human and represents your brand perfectly.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="bg-primary-blue text-white w-24 h-24 rounded-full flex items-center justify-center text-4xl font-extrabold flex-shrink-0 shadow-glow-strong">
                3
              </div>
              <div className="flex-grow bg-white p-8 rounded-2xl shadow-glow glow-hover">
                <h3 className="text-3xl font-bold mb-4 text-primary-navy">Intelligent Conversation</h3>
                <p className="text-xl text-gray-700 leading-relaxed">
                  The AI engages in natural conversation, answers common questions about your services, pricing, and availability. It's trained on your business details and can handle complex inquiries.
                </p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="bg-primary-blue text-white w-24 h-24 rounded-full flex items-center justify-center text-4xl font-extrabold flex-shrink-0 shadow-glow-strong">
                4
              </div>
              <div className="flex-grow bg-white p-8 rounded-2xl shadow-glow glow-hover">
                <h3 className="text-3xl font-bold mb-4 text-primary-navy">Books Appointment Automatically</h3>
                <p className="text-xl text-gray-700 leading-relaxed">
                  The AI checks your real-time calendar availability, offers time slots, and books the appointment directly into your calendar. The customer receives instant confirmation via SMS or email.
                </p>
              </div>
            </div>

            {/* Step 5 */}
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="bg-primary-blue text-white w-24 h-24 rounded-full flex items-center justify-center text-4xl font-extrabold flex-shrink-0 shadow-glow-strong">
                5
              </div>
              <div className="flex-grow bg-white p-8 rounded-2xl shadow-glow glow-hover">
                <h3 className="text-3xl font-bold mb-4 text-primary-navy">You Get Full Details</h3>
                <p className="text-xl text-gray-700 leading-relaxed">
                  Instantly receive a notification with the complete call transcript, audio recording, customer information, appointment details, and any notes. Everything syncs to your CRM automatically.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-primary-navy">
            Powerful Features Built In
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="bg-bg-slate p-8 rounded-xl shadow-glow glow-hover">
              <div className="text-5xl mb-4">🌍</div>
              <h3 className="text-2xl font-bold mb-3 text-primary-navy">24/7/365 Availability</h3>
              <p className="text-gray-700">
                Never miss a call, day or night, weekends or holidays. Your AI receptionist is always on.
              </p>
            </div>

            <div className="bg-bg-slate p-8 rounded-xl shadow-glow glow-hover">
              <div className="text-5xl mb-4">🎯</div>
              <h3 className="text-2xl font-bold mb-3 text-primary-navy">Lead Qualification</h3>
              <p className="text-gray-700">
                AI asks qualifying questions to identify high-value leads and routes them appropriately.
              </p>
            </div>

            <div className="bg-bg-slate p-8 rounded-xl shadow-glow glow-hover">
              <div className="text-5xl mb-4">📞</div>
              <h3 className="text-2xl font-bold mb-3 text-primary-navy">Unlimited Concurrent Calls</h3>
              <p className="text-gray-700">
                Handle as many calls as you receive simultaneously. No busy signals ever.
              </p>
            </div>

            <div className="bg-bg-slate p-8 rounded-xl shadow-glow glow-hover">
              <div className="text-5xl mb-4">📅</div>
              <h3 className="text-2xl font-bold mb-3 text-primary-navy">Calendar Integration</h3>
              <p className="text-gray-700">
                Syncs with Google Calendar, Outlook, and major scheduling platforms in real-time.
              </p>
            </div>

            <div className="bg-bg-slate p-8 rounded-xl shadow-glow glow-hover">
              <div className="text-5xl mb-4">💬</div>
              <h3 className="text-2xl font-bold mb-3 text-primary-navy">SMS Follow-Up</h3>
              <p className="text-gray-700">
                Automatically send confirmation texts, reminders, and follow-up messages.
              </p>
            </div>

            <div className="bg-bg-slate p-8 rounded-xl shadow-glow glow-hover">
              <div className="text-5xl mb-4">🔄</div>
              <h3 className="text-2xl font-bold mb-3 text-primary-navy">CRM Integration</h3>
              <p className="text-gray-700">
                Works seamlessly with Salesforce, HubSpot, and other popular CRM platforms.
              </p>
            </div>

            <div className="bg-bg-slate p-8 rounded-xl shadow-glow glow-hover">
              <div className="text-5xl mb-4">📊</div>
              <h3 className="text-2xl font-bold mb-3 text-primary-navy">Analytics Dashboard</h3>
              <p className="text-gray-700">
                Track call volume, conversion rates, and revenue impact with detailed analytics.
              </p>
            </div>

            <div className="bg-bg-slate p-8 rounded-xl shadow-glow glow-hover">
              <div className="text-5xl mb-4">🎨</div>
              <h3 className="text-2xl font-bold mb-3 text-primary-navy">Fully Customizable</h3>
              <p className="text-gray-700">
                Customize greetings, scripts, workflows, and voice to match your brand perfectly.
              </p>
            </div>

            <div className="bg-bg-slate p-8 rounded-xl shadow-glow glow-hover">
              <div className="text-5xl mb-4">⚡</div>
              <h3 className="text-2xl font-bold mb-3 text-primary-navy">Instant Transfer</h3>
              <p className="text-gray-700">
                Route urgent calls or VIP customers to your team based on custom rules.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Details */}
      <section className="py-20 bg-bg-slate">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-primary-navy">
            The Technology Behind It
          </h2>

          <div className="max-w-4xl mx-auto space-y-8">
            <div className="bg-white p-8 rounded-xl shadow-glow border-l-4 border-primary-blue">
              <h3 className="text-2xl font-bold mb-4 text-primary-navy">Advanced AI Voice Technology</h3>
              <p className="text-lg text-gray-700">
                Elite Agent Hub uses cutting-edge natural language processing and voice synthesis to create conversations that are indistinguishable from human interactions. The AI understands context, handles interruptions, and responds naturally.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-glow border-l-4 border-primary-blue">
              <h3 className="text-2xl font-bold mb-4 text-primary-navy">Real-Time Calendar Sync</h3>
              <p className="text-lg text-gray-700">
                Our system integrates directly with your calendar via secure APIs, checking availability in real-time and preventing double-bookings. Appointments are confirmed instantly in both systems.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-glow border-l-4 border-primary-blue">
              <h3 className="text-2xl font-bold mb-4 text-primary-navy">Enterprise-Grade Security</h3>
              <p className="text-lg text-gray-700">
                All calls and data are encrypted end-to-end. We're fully GDPR compliant and follow industry-leading security practices to protect your customers' information.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-glow border-l-4 border-primary-blue">
              <h3 className="text-2xl font-bold mb-4 text-primary-navy">Continuous Learning</h3>
              <p className="text-lg text-gray-700">
                The AI improves over time by learning from each interaction, becoming more effective at handling your specific business needs and customer questions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Setup Process */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-primary-navy">
            Getting Started is Easy
          </h2>

          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-primary-blue text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6 shadow-glow">
                1
              </div>
              <h3 className="text-2xl font-bold mb-4 text-primary-navy">Book a Demo</h3>
              <p className="text-lg text-gray-700">
                Schedule a personalized demo to see Elite Agent Hub in action and get your questions answered.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-primary-blue text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6 shadow-glow">
                2
              </div>
              <h3 className="text-2xl font-bold mb-4 text-primary-navy">Quick Setup</h3>
              <p className="text-lg text-gray-700">
                Our team handles the technical setup and trains the AI on your business. Usually done in 24-48 hours.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-primary-blue text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6 shadow-glow">
                3
              </div>
              <h3 className="text-2xl font-bold mb-4 text-primary-navy">Go Live</h3>
              <p className="text-lg text-gray-700">
                Start capturing every call and never miss another customer. We provide ongoing support.
              </p>
            </div>
          </div>

          <div className="text-center mt-16">
            <Link
              to="/book-demo"
              className="inline-block bg-cta-gold text-primary-navy px-12 py-6 rounded-xl font-bold text-xl hover:shadow-glow-strong hover:scale-110 transition-all duration-300"
            >
              Book Your Free Demo
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Band */}
      <CtaBand
        title="Ready to Transform Your Business?"
        subtitle="See how Elite Agent Hub can protect your revenue and delight your customers."
        buttonText="Get Started Now"
        buttonLink="/book-demo"
        variant="blue"
      />
    </div>
  );
}
