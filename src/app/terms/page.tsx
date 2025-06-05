import React from "react";

const TermsOfServicePage: React.FC = () => {
  return (
    <section className="bg-white text-gray-800 px-6 py-16 md:px-12 lg:px-32">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Terms of Service</h1>

        <p className="mb-6 text-[16px] leading-relaxed">
          // eslint-disable-next-line react/no-unescaped-entities
          These Terms of Service ("Terms") govern your use of the InnovatePay Hub website and services. By accessing or using our site, you agree to be bound by these Terms. If you do not agree with them, please do not use our website.
        </p>

        <h2 className="text-xl font-semibold mt-8 mb-3">1. Use of Our Services</h2>
        <p className="mb-6">
          You agree to use our website and services only for lawful purposes. You may not use our site to engage in any fraudulent, harmful, or malicious activities. InnovatePay Hub reserves the right to refuse service to anyone at our discretion.
        </p>

        <h2 className="text-xl font-semibold mt-8 mb-3">2. Intellectual Property</h2>
        <p className="mb-6">
          All content on this website&mdash;including text, graphics, logos, images, and software&mdash;is the property of InnovatePay Hub or its content providers and is protected by applicable copyright and intellectual property laws. You may not reproduce, distribute, or exploit any content without prior written permission.
        </p>

        <h2 className="text-xl font-semibold mt-8 mb-3">3. Third-Party Links</h2>
        <p className="mb-6">
          Our website may contain links to third-party websites or services. We are not responsible for the content, accuracy, or practices of any third-party websites. Visiting those sites is at your own risk.
        </p>

        <h2 className="text-xl font-semibold mt-8 mb-3">4. Limitation of Liability</h2>
        <p className="mb-6">
          InnovatePay Hub is not liable for any direct, indirect, incidental, or consequential damages that may arise from your use of&mdash;or inability to use&mdash;our website or services. This includes, but is not limited to, damages for loss of profits, data, or other intangible losses.
        </p>

        <h2 className="text-xl font-semibold mt-8 mb-3">5. Service Modifications</h2>
        <p className="mb-6">
          We reserve the right to modify, suspend, or discontinue any part of our website or services at any time without notice or liability.
        </p>

        <h2 className="text-xl font-semibold mt-8 mb-3">6. Termination</h2>
        <p className="mb-6">
          We may terminate or suspend your access to our services at any time, without notice, for any reason, including violation of these Terms.
        </p>

        <h2 className="text-xl font-semibold mt-8 mb-3">7. Governing Law</h2>
        <p className="mb-6">
          These Terms are governed by and construed in accordance with the laws of your local jurisdiction, without regard to its conflict of law principles.
        </p>

        <h2 className="text-xl font-semibold mt-8 mb-3">8. Changes to These Terms</h2>
        <p className="mb-6">
          InnovatePay Hub may revise these Terms from time to time. Any changes will be posted on this page. Your continued use of the website after changes are made constitutes acceptance of the new Terms.
        </p>

        <h2 className="text-xl font-semibold mt-8 mb-3">9. Contact Us</h2>
        <p className="mb-6">
          If you have any questions about these Terms, please contact us:
        </p>
        <p className="mb-1">📧 Email: <a href="mailto:info@innovatepayhub.com" className="text-teal-600 underline">info@innovatepayhub.com</a></p>
        <p>🌐 Website: <a href="https://www.innovatepayhub.com" className="text-teal-600 underline">www.innovatepayhub.com</a></p>

        <p className="mt-10 text-sm text-gray-500">Last updated: June 6, 2025</p>
      </div>
    </section>
  );
};

export default TermsOfServicePage;
