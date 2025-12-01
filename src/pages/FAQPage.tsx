import FaqAccordion from '../components/FaqAccordion';
import CtaBand from '../components/CtaBand';

export default function FAQPage() {
  const faqs = [
    {
      question: 'How does the AI receptionist sound?',
      answer:
        'Our AI sounds completely natural and professional. It uses advanced voice synthesis to create lifelike conversations that your customers will find indistinguishable from a human receptionist. You can even customize the voice, tone, and personality to match your brand.',
    },
    {
      question: 'Can it handle multiple calls at the same time?',
      answer:
        'Yes! Unlike human receptionists who can only handle one call at a time, Elite Agent Hub can answer unlimited simultaneous calls. This means no more busy signals or customers being put on hold.',
    },
    {
      question: 'What happens to the call transcripts and recordings?',
      answer:
        'Every call is automatically transcribed and recorded. You receive instant notifications with full transcripts, call recordings, and lead details. All data is securely stored in your dashboard and can be integrated with your CRM.',
    },
    {
      question: 'How long does setup take?',
      answer:
        'Most businesses are up and running within 24-48 hours. We handle the technical setup, configure your call flows, and train the AI on your business details. Our team guides you through every step.',
    },
    {
      question: 'Can I customize what the AI says?',
      answer:
        'Absolutely! You have full control over your AI agent\'s responses, call scripts, and workflows. We work with you to customize everything from greetings to qualification questions to appointment booking flows.',
    },
    {
      question: 'Does it integrate with my calendar?',
      answer:
        'Yes! Elite Agent Hub integrates with Google Calendar, Outlook, and most major scheduling platforms. The AI can check availability and book appointments directly into your calendar in real-time.',
    },
    {
      question: 'What if a call needs to go to a human?',
      answer:
        'The AI can be configured to transfer calls to your team based on custom rules. You decide when calls should be transferred — for specific keywords, urgent situations, or VIP customers.',
    },
    {
      question: 'Is there a contract or long-term commitment?',
      answer:
        'No contracts required. All plans are month-to-month and you can cancel anytime. Yearly plans offer savings but are still flexible with no penalties for cancellation.',
    },
    {
      question: 'What industries does this work for?',
      answer:
        'Elite Agent Hub works for virtually any service business: home services (plumbers, electricians, HVAC), medical/dental practices, legal firms, real estate agencies, automotive services, salons, and more. If you get phone calls, we can help.',
    },
    {
      question: 'Can it handle appointment rescheduling and cancellations?',
      answer:
        'Yes! The AI can handle the full appointment lifecycle — scheduling, rescheduling, cancellations, and reminders. It checks your calendar availability and manages everything automatically.',
    },
    {
      question: 'What languages does it support?',
      answer:
        'Elite Agent Hub currently supports English with multiple accents (US, UK, Australian). We\'re expanding to Spanish, French, and other languages. Contact us about specific language needs.',
    },
    {
      question: 'How secure is my customer data?',
      answer:
        'We take security seriously. All data is encrypted in transit and at rest. We\'re GDPR compliant and follow industry best practices for data protection. Your customer information is never shared or sold.',
    },
    {
      question: 'Can I try it before committing?',
      answer:
        'Yes! Book a free demo and we\'ll show you Elite Agent Hub in action with a customized demo for your specific business. You\'ll be able to test the AI and see exactly how it works.',
    },
    {
      question: 'What if my business gets busier — will the AI handle it?',
      answer:
        'Elite Agent Hub scales infinitely. Whether you get 10 calls or 1,000 calls per day, the AI handles every single one. No additional staff needed, no busy signals, no missed opportunities.',
    },
    {
      question: 'Do you offer support if I need help?',
      answer:
        'Yes! All plans include support. Higher-tier plans get priority support, and Elite Unlimited includes a dedicated account manager. We also provide comprehensive training and documentation.',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-navy via-primary-blue to-primary-navy text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
            Frequently Asked Questions
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
            Everything you need to know about Elite Agent Hub.
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-bg-slate">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <FaqAccordion faqs={faqs} />
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-primary-navy">
            Still Have Questions?
          </h2>
          <p className="text-xl text-gray-700 mb-12 max-w-3xl mx-auto">
            We're here to help. Book a free demo and we'll answer all your questions and show you how Elite Agent Hub can transform your business.
          </p>
          <a
            href="/book-demo"
            className="inline-block bg-cta-gold text-primary-navy px-12 py-6 rounded-xl font-bold text-xl hover:shadow-glow-strong hover:scale-110 transition-all duration-300"
          >
            Book a Free Demo
          </a>
        </div>
      </section>

      {/* CTA Band */}
      <CtaBand
        title="Ready to Never Miss Another Customer?"
        subtitle="See Elite Agent Hub in action with a personalized demo."
        buttonText="Book Your Demo"
        buttonLink="/book-demo"
        variant="blue"
      />
    </div>
  );
}
