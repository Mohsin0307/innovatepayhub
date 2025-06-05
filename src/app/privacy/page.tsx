import React from "react";

const PrivacyPolicyPage: React.FC = () => {
  return (
    <section className="bg-white text-gray-800 px-6 py-16 md:px-12 lg:px-32">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>

        <p className="mb-6 text-[16px] leading-relaxed">
          This Privacy Policy describes how InnovatePay Hub collects, uses, and protects your information when you use our website and services.
        </p>

        <h2 className="text-xl font-semibold mt-8 mb-3">1. Information We Collect</h2>
        <p className="mb-4">
          We may collect personal information such as your name, email address, phone number, company name, and other relevant details when you:
        </p>
        <ul className="list-disc ml-6 mb-6 space-y-1">
          <li>Fill out a contact form</li>
          <li>Subscribe to our newsletter</li>
          <li>Request a consultation or services</li>
        </ul>

        <h2 className="text-xl font-semibold mt-8 mb-3">2. How We Use Your Information</h2>
        <p className="mb-6">
          Your information is used to provide and improve our services, respond to your inquiries, and communicate with you. We may also use it to:
        </p>
        <ul className="list-disc ml-6 mb-6 space-y-1">
          <li>Send important updates or promotional content</li>
          <li>Analyze usage data to improve user experience</li>
          <li>Comply with legal obligations</li>
        </ul>

        <h2 className="text-xl font-semibold mt-8 mb-3">3. Data Sharing and Security</h2>
        <p className="mb-6">
          We do not sell or share your personal data with third parties except to trusted partners who help us operate our website or deliver services—under strict confidentiality. All data is stored securely, and we implement reasonable measures to protect it from unauthorized access.
        </p>

        <h2 className="text-xl font-semibold mt-8 mb-3">4. Your Rights</h2>
        <p className="mb-6">
          You have the right to request access, correction, or deletion of your personal information. You may also unsubscribe from our communications at any time by using the link in our emails or contacting us directly.
        </p>

        <h2 className="text-xl font-semibold mt-8 mb-3">5. Cookies</h2>
        <p className="mb-6">
          We may use cookies and similar technologies to enhance your browsing experience and collect anonymous analytics data. You can control cookie settings through your browser preferences.
        </p>

        <h2 className="text-xl font-semibold mt-8 mb-3">6. Third-Party Links</h2>
        <p className="mb-6">
          Our website may contain links to other websites. We are not responsible for the privacy practices or content of those third-party sites.
        </p>

        <h2 className="text-xl font-semibold mt-8 mb-3">7. Updates to This Policy</h2>
        <p className="mb-6">
          We may update this Privacy Policy from time to time. Any changes will be posted on this page with a revised effective date.
        </p>

        <h2 className="text-xl font-semibold mt-8 mb-3">8. Contact Us</h2>
        <p className="mb-6">
          If you have any questions about this policy or how we handle your data, please contact us at:
        </p>
        <p className="mb-1">📧 Email: <a href="mailto:info@innovatepayhub.com" className="text-teal-600 underline">info@innovatepayhub.com</a></p>
        <p>🌐 Website: <a href="https://www.innovatepayhub.com" className="text-teal-600 underline">www.innovatepayhub.com</a></p>

        <p className="mt-10 text-sm text-gray-500">Last updated: June 6, 2025</p>
      </div>
    </section>
  );
};

export default PrivacyPolicyPage;
