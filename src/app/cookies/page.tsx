import React from "react";

const CookiePolicyPage: React.FC = () => {
  return (
    <section className="bg-white text-gray-800 px-6 py-16 md:px-12 lg:px-32">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Cookie Policy</h1>

        <p className="mb-6 text-[16px] leading-relaxed">
          This Cookie Policy explains how InnovatePay Hub uses cookies and similar technologies on our website. By continuing to browse or use our site, you consent to the use of cookies as described in this policy.
        </p>

        <h2 className="text-xl font-semibold mt-8 mb-3">1. What Are Cookies?</h2>
        <p className="mb-6">
          Cookies are small text files that are stored on your device when you visit a website. They help improve your experience by remembering your preferences, enabling certain functionality, and gathering analytics data.
        </p>

        <h2 className="text-xl font-semibold mt-8 mb-3">2. Types of Cookies We Use</h2>
        <ul className="list-disc ml-6 mb-6 space-y-1">
          <li><strong>Essential Cookies:</strong> Required for core functionality, such as page navigation and secure access to areas of the website.</li>
          <li><strong>Performance & Analytics Cookies:</strong> Help us understand how users interact with the site so we can improve performance and content.</li>
          <li><strong>Functional Cookies:</strong> Remember your settings and preferences (like language or location) to personalize your experience.</li>
          <li><strong>Marketing Cookies:</strong> May be used to deliver relevant advertising and track marketing effectiveness. (Used only if applicable.)</li>
        </ul>

        <h2 className="text-xl font-semibold mt-8 mb-3">3. Managing Cookies</h2>
        <p className="mb-6">
          You can manage or disable cookies through your browser settings. Please note that disabling certain cookies may impact the functionality of the site.
        </p>

        <h2 className="text-xl font-semibold mt-8 mb-3">4. Third-Party Cookies</h2>
        <p className="mb-6">
          We may use third-party services like Google Analytics that place cookies to help us analyze website usage and trends. These cookies are subject to the third party’s own privacy policies.
        </p>

        <h2 className="text-xl font-semibold mt-8 mb-3">5. Consent</h2>
        <p className="mb-6">
          By using our website, you consent to our use of cookies as outlined in this policy. When required, a cookie consent banner will be shown to obtain your permission explicitly.
        </p>

        <h2 className="text-xl font-semibold mt-8 mb-3">6. Updates to This Policy</h2>
        <p className="mb-6">
          We may update this Cookie Policy to reflect changes in technology, legal requirements, or our practices. Updates will be posted on this page with a revised effective date.
        </p>

        <h2 className="text-xl font-semibold mt-8 mb-3">7. Contact Us</h2>
        <p className="mb-6">
          If you have any questions about our Cookie Policy, please contact us:
        </p>
        <p className="mb-1">📧 Email: <a href="mailto:info@innovatepayhub.com" className="text-teal-600 underline">info@innovatepayhub.com</a></p>
        <p>🌐 Website: <a href="https://www.innovatepayhub.com" className="text-teal-600 underline">www.innovatepayhub.com</a></p>

        <p className="mt-10 text-sm text-gray-500">Last updated: June 6, 2025</p>
      </div>
    </section>
  );
};

export default CookiePolicyPage;
