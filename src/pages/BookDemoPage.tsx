import { useEffect } from 'react';

export default function BookDemoPage() {
  useEffect(() => {
    // Load the booking widget script
    const script = document.createElement('script');
    script.src = 'https://link.msgsndr.com/js/form_embed.js';
    script.type = 'text/javascript';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      // Cleanup script on unmount
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-navy via-primary-blue to-primary-navy text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
            Book Your Free Demo
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
            See Elite Agent Hub in action. We'll customize a demo for your business and answer all your questions.
          </p>
        </div>
      </section>

      {/* Booking Form Section */}
      <section className="py-20 bg-bg-slate">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Benefits Before Form */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              <div className="bg-white p-6 rounded-xl shadow-glow text-center">
                <div className="text-4xl mb-4">🎯</div>
                <h3 className="text-xl font-bold mb-2 text-primary-navy">Personalized Demo</h3>
                <p className="text-gray-600">See how it works for your specific business</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-glow text-center">
                <div className="text-4xl mb-4">💡</div>
                <h3 className="text-xl font-bold mb-2 text-primary-navy">Expert Guidance</h3>
                <p className="text-gray-600">Get answers to all your questions</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-glow text-center">
                <div className="text-4xl mb-4">⚡</div>
                <h3 className="text-xl font-bold mb-2 text-primary-navy">Quick Setup</h3>
                <p className="text-gray-600">Learn how fast you can get started</p>
              </div>
            </div>

            {/* Booking Widget */}
            <div className="bg-white p-8 rounded-2xl shadow-glow-strong">
              <h2 className="text-3xl font-bold mb-8 text-center text-primary-navy">
                Schedule Your Demo
              </h2>
              <div className="booking-widget-container">
                <iframe
                  src="https://api.leadconnectorhq.com/widget/booking/i5FDnRI93yvxtYQGNq1Q"
                  style={{
                    width: '100%',
                    border: 'none',
                    overflow: 'hidden',
                    minHeight: '600px',
                  }}
                  scrolling="no"
                  id="i5FDnRI93yvxtYQGNq1Q_1764126279030"
                  title="Book a Demo"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What to Expect */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-primary-navy">
              What to Expect in Your Demo
            </h2>
            <div className="space-y-6">
              <div className="flex gap-6 items-start">
                <div className="bg-primary-blue text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold flex-shrink-0">
                  1
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2 text-primary-navy">
                    Discover Your Needs
                  </h3>
                  <p className="text-lg text-gray-700">
                    We'll learn about your business, call volume, and specific challenges with missed calls.
                  </p>
                </div>
              </div>

              <div className="flex gap-6 items-start">
                <div className="bg-primary-blue text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold flex-shrink-0">
                  2
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2 text-primary-navy">
                    Live Demo
                  </h3>
                  <p className="text-lg text-gray-700">
                    Experience Elite Agent Hub in action with a customized demo showing how it handles your type of calls.
                  </p>
                </div>
              </div>

              <div className="flex gap-6 items-start">
                <div className="bg-primary-blue text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold flex-shrink-0">
                  3
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2 text-primary-navy">
                    ROI Analysis
                  </h3>
                  <p className="text-lg text-gray-700">
                    We'll calculate exactly how much revenue you're losing to missed calls and how much you could save.
                  </p>
                </div>
              </div>

              <div className="flex gap-6 items-start">
                <div className="bg-primary-blue text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold flex-shrink-0">
                  4
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2 text-primary-navy">
                    Custom Solution
                  </h3>
                  <p className="text-lg text-gray-700">
                    Get a personalized recommendation on the best plan and setup for your business.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 bg-bg-slate">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-8 text-primary-navy">
            Join Hundreds of Businesses
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto mb-8">
            Elite Agent Hub is trusted by businesses across industries to protect their revenue and never miss another customer.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-lg font-semibold text-primary-blue">
            <span className="bg-white px-6 py-3 rounded-lg shadow-glow">HVAC</span>
            <span className="bg-white px-6 py-3 rounded-lg shadow-glow">Plumbing</span>
            <span className="bg-white px-6 py-3 rounded-lg shadow-glow">Legal</span>
            <span className="bg-white px-6 py-3 rounded-lg shadow-glow">Medical</span>
            <span className="bg-white px-6 py-3 rounded-lg shadow-glow">Real Estate</span>
            <span className="bg-white px-6 py-3 rounded-lg shadow-glow">Automotive</span>
            <span className="bg-white px-6 py-3 rounded-lg shadow-glow">Salons & Spas</span>
          </div>
        </div>
      </section>
    </div>
  );
}
