import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CookiePolicy() {
  return (
    <div className="pt-24 pb-16 min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <Link
          to="/"
          className="flex items-center space-x-2 text-[#064e3b] hover:text-[#10b981] transition-colors mb-8 group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="font-medium">Back to Home</span>
        </Link>

        <h1 className="text-4xl font-serif text-[#064e3b] mb-4">Cookie Policy</h1>
        <p className="text-gray-600 mb-8">Last Updated: 10th January 2026</p>

        <div className="prose prose-lg text-gray-700 max-w-none">
          <p className="mb-8">
            This Cookie Policy explains how aishalogy.com uses cookies and similar technologies.
          </p>

          <h2 className="text-2xl font-semibold text-[#064e3b] mb-4 mt-8">1. What Are Cookies?</h2>
          <p className="mb-4">
            Cookies are small text files stored on your device to improve website functionality and user experience.
          </p>

          <h2 className="text-2xl font-semibold text-[#064e3b] mb-4 mt-8">2. Types of Cookies We Use</h2>
          
          <h3 className="text-xl font-medium text-[#064e3b] mb-2 mt-6">a) Essential Cookies</h3>
          <p className="mb-4">Required for basic website functionality.</p>

          <h3 className="text-xl font-medium text-[#064e3b] mb-2 mt-6">b) Performance & Analytics Cookies</h3>
          <p className="mb-4">Help us understand how users interact with the website (e.g., page visits, traffic sources).</p>

          <h3 className="text-xl font-medium text-[#064e3b] mb-2 mt-6">c) Functional Cookies</h3>
          <p className="mb-4">Remember user preferences to enhance experience.</p>

          <h2 className="text-2xl font-semibold text-[#064e3b] mb-4 mt-8">3. How We Use Cookies</h2>
          <p className="mb-4">We use cookies to:</p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Improve website performance</li>
            <li>Analyze traffic and usage patterns</li>
            <li>Enhance user experience</li>
          </ul>

          <h2 className="text-2xl font-semibold text-[#064e3b] mb-4 mt-8">4. Managing Cookies</h2>
          <p className="mb-4">
            You can control or disable cookies through your browser settings. Disabling cookies may affect website functionality.
          </p>

          <h2 className="text-2xl font-semibold text-[#064e3b] mb-4 mt-8">5. Third-Party Cookies</h2>
          <p className="mb-4">
            Some cookies may be placed by third-party services (such as analytics providers). We do not control these cookies.
          </p>

          <h2 className="text-2xl font-semibold text-[#064e3b] mb-4 mt-8">6. Changes to This Policy</h2>
          <p className="mb-4">
            We may update this Cookie Policy periodically. Any updates will be reflected on this page.
          </p>

          <h2 className="text-2xl font-semibold text-[#064e3b] mb-4 mt-8">7. Contact Us</h2>
          <p className="mb-4">
            For questions regarding cookies, contact: <br />
            📧 <a href="mailto:ash.tahir13@gmail.com" className="text-[#10b981] hover:underline">ash.tahir13@gmail.com</a>
          </p>
        </div>
      </div>
    </div>
  );
}
