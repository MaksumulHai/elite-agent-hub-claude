export default function LegalPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-navy via-primary-blue to-primary-navy text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
            Legal & Privacy
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
            Your privacy and security are our top priorities.
          </p>
        </div>
      </section>

      {/* Legal Content */}
      <section className="py-20 bg-bg-slate">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-12">
            {/* Privacy Policy */}
            <div className="bg-white p-8 md:p-12 rounded-2xl shadow-glow">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-primary-navy">
                Privacy Policy
              </h2>

              <div className="space-y-6 text-gray-700 leading-relaxed">
                <div>
                  <h3 className="text-2xl font-bold mb-3 text-primary-navy">Information We Collect</h3>
                  <p className="mb-4">
                    Elite Agent Hub collects information necessary to provide our AI receptionist services, including:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Business contact information (name, phone, email, address)</li>
                    <li>Call recordings and transcripts</li>
                    <li>Customer interaction data</li>
                    <li>Calendar and scheduling information</li>
                    <li>Payment and billing information</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-2xl font-bold mb-3 text-primary-navy">How We Use Your Information</h3>
                  <p className="mb-4">
                    We use collected information to:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Provide and improve our AI receptionist services</li>
                    <li>Process appointments and customer interactions</li>
                    <li>Send service notifications and updates</li>
                    <li>Analyze and improve AI performance</li>
                    <li>Comply with legal obligations</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-2xl font-bold mb-3 text-primary-navy">Data Security</h3>
                  <p>
                    We implement industry-leading security measures including end-to-end encryption, secure data centers,
                    regular security audits, and strict access controls. All data is encrypted both in transit and at rest.
                    We are GDPR compliant and follow SOC 2 Type II standards.
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-bold mb-3 text-primary-navy">Data Retention</h3>
                  <p>
                    Call recordings and transcripts are retained for the duration of your subscription plus 90 days for
                    compliance purposes. You can request deletion of your data at any time by contacting our support team.
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-bold mb-3 text-primary-navy">Third-Party Sharing</h3>
                  <p>
                    We do not sell or share your data with third parties for marketing purposes. We only share data with
                    service providers necessary to operate our platform (hosting, payment processing, CRM integrations)
                    under strict confidentiality agreements.
                  </p>
                </div>
              </div>
            </div>

            {/* Terms of Service */}
            <div className="bg-white p-8 md:p-12 rounded-2xl shadow-glow">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-primary-navy">
                Terms of Service
              </h2>

              <div className="space-y-6 text-gray-700 leading-relaxed">
                <div>
                  <h3 className="text-2xl font-bold mb-3 text-primary-navy">Service Agreement</h3>
                  <p>
                    By using Elite Agent Hub, you agree to these terms. Our service provides AI-powered phone reception,
                    appointment booking, and call management. We guarantee 99.9% uptime and provide 24/7 technical support.
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-bold mb-3 text-primary-navy">Billing and Payments</h3>
                  <p className="mb-4">
                    Subscription terms:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Monthly plans are billed on the same day each month</li>
                    <li>Yearly plans are billed upfront with a discount</li>
                    <li>Additional minutes (if applicable) are billed monthly at $0.13/min</li>
                    <li>Additional locations are billed at $99/month per location</li>
                    <li>All fees are non-refundable except as required by law</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-2xl font-bold mb-3 text-primary-navy">Cancellation Policy</h3>
                  <p>
                    You may cancel your subscription at any time with no penalties. Monthly plans can be cancelled with
                    immediate effect. Yearly plans will continue until the end of the paid period. No refunds are provided
                    for unused time or features.
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-bold mb-3 text-primary-navy">Acceptable Use</h3>
                  <p className="mb-4">
                    You agree not to:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Use the service for illegal activities</li>
                    <li>Harass or spam customers</li>
                    <li>Attempt to reverse engineer or hack the platform</li>
                    <li>Share your account credentials with unauthorized parties</li>
                    <li>Use the service to impersonate others</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-2xl font-bold mb-3 text-primary-navy">Limitation of Liability</h3>
                  <p>
                    Elite Agent Hub is provided "as is" without warranties. We are not liable for indirect, incidental,
                    or consequential damages. Our maximum liability is limited to the amount you paid in the past 12 months.
                    We are not responsible for missed calls due to customer's internet connectivity or phone service issues.
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-bold mb-3 text-primary-navy">Service Level Agreement</h3>
                  <p>
                    We guarantee 99.9% uptime. If we fail to meet this standard, you may be eligible for service credits.
                    Downtime for scheduled maintenance does not count against our SLA.
                  </p>
                </div>
              </div>
            </div>

            {/* GDPR & Compliance */}
            <div className="bg-white p-8 md:p-12 rounded-2xl shadow-glow">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-primary-navy">
                GDPR & Compliance
              </h2>

              <div className="space-y-6 text-gray-700 leading-relaxed">
                <p>
                  Elite Agent Hub is fully compliant with GDPR (General Data Protection Regulation) and other major
                  privacy regulations including CCPA (California Consumer Privacy Act).
                </p>

                <div>
                  <h3 className="text-2xl font-bold mb-3 text-primary-navy">Your Rights</h3>
                  <p className="mb-4">
                    Under GDPR, you have the right to:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Access your personal data</li>
                    <li>Correct inaccurate data</li>
                    <li>Request deletion of your data</li>
                    <li>Object to data processing</li>
                    <li>Export your data in a portable format</li>
                    <li>Withdraw consent at any time</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-2xl font-bold mb-3 text-primary-navy">Call Recording Compliance</h3>
                  <p>
                    All calls are recorded for quality and training purposes. Customers are notified at the beginning
                    of each call that it may be recorded. You are responsible for compliance with local and federal
                    call recording laws in your jurisdiction.
                  </p>
                </div>
              </div>
            </div>

            {/* Contact */}
            <div className="bg-primary-blue text-white p-8 md:p-12 rounded-2xl shadow-glow-strong text-center">
              <h2 className="text-3xl font-bold mb-4">Questions About Our Legal Policies?</h2>
              <p className="text-xl mb-6">
                Our team is here to help answer any questions about privacy, security, or terms of service.
              </p>
              <a
                href="/book-demo"
                className="inline-block bg-cta-gold text-primary-navy px-10 py-4 rounded-xl font-bold text-lg hover:shadow-glow-strong hover:scale-110 transition-all duration-300"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Last Updated */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 text-center text-gray-600">
          <p>Last Updated: December 2024</p>
        </div>
      </section>
    </div>
  );
}
