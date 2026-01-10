import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function PrivacyPolicy() {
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

        <h1 className="text-4xl font-serif text-[#064e3b] mb-4">Privacy Policy</h1>
        <p className="text-gray-600 mb-8">Last Updated: 10th January 2026</p>

        <div className="prose prose-lg text-gray-700 max-w-none">
          <p className="mb-8">
            Welcome to aishalogy.com ("we", "our", "us"). Your privacy is important to us, and this Privacy Policy explains how we collect, use, disclose, and protect your information when you visit or use our website.
          </p>

          <h2 className="text-2xl font-semibold text-[#064e3b] mb-4 mt-8">1. Information We Collect</h2>
          
          <h3 className="text-xl font-medium text-[#064e3b] mb-2 mt-6">a) Personal Information</h3>
          <p className="mb-4">We may collect personal information that you voluntarily provide, including but not limited to:</p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Name</li>
            <li>Email address</li>
            <li>Any information you submit through contact forms or subscriptions</li>
          </ul>

          <h3 className="text-xl font-medium text-[#064e3b] mb-2 mt-6">b) Automatically Collected Information</h3>
          <p className="mb-4">When you visit aishalogy.com, we may automatically collect:</p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>IP address</li>
            <li>Browser type and version</li>
            <li>Device information</li>
            <li>Pages visited and time spent</li>
            <li>Referring URLs</li>
          </ul>

          <h2 className="text-2xl font-semibold text-[#064e3b] mb-4 mt-8">2. How We Use Your Information</h2>
          <p className="mb-4">We use the collected information to:</p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Provide and maintain our services</li>
            <li>Improve website performance and user experience</li>
            <li>Respond to inquiries and emails</li>
            <li>Send updates, newsletters, or important notifications (if opted in)</li>
            <li>Ensure security and prevent misuse</li>
          </ul>

          <h2 className="text-2xl font-semibold text-[#064e3b] mb-4 mt-8">3. Cookies and Tracking Technologies</h2>
          <p className="mb-4">
            We use cookies and similar technologies to enhance user experience. Details about cookies are explained in our Cookie Policy.
          </p>

          <h2 className="text-2xl font-semibold text-[#064e3b] mb-4 mt-8">4. Data Sharing and Disclosure</h2>
          <p className="mb-4">We do not sell or rent your personal data. We may share information only:</p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>When required by law</li>
            <li>To protect our rights and users</li>
            <li>With trusted third-party service providers (analytics, hosting, etc.) under confidentiality agreements</li>
          </ul>

          <h2 className="text-2xl font-semibold text-[#064e3b] mb-4 mt-8">5. Data Security</h2>
          <p className="mb-4">
            We implement reasonable technical and organizational measures to protect your data. However, no method of transmission over the internet is 100% secure.
          </p>

          <h2 className="text-2xl font-semibold text-[#064e3b] mb-4 mt-8">6. Your Rights</h2>
          <p className="mb-4">Depending on applicable laws, you may have the right to:</p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Access your personal data</li>
            <li>Request correction or deletion</li>
            <li>Withdraw consent</li>
          </ul>
          <p className="mb-4">To exercise these rights, contact us at <a href="mailto:ash.tahir13@gmail.com" className="text-[#10b981] hover:underline">ash.tahir13@gmail.com</a>.</p>

          <h2 className="text-2xl font-semibold text-[#064e3b] mb-4 mt-8">7. Third-Party Links</h2>
          <p className="mb-4">
            Our website may contain links to external sites. We are not responsible for their privacy practices.
          </p>

          <h2 className="text-2xl font-semibold text-[#064e3b] mb-4 mt-8">8. Changes to This Policy</h2>
          <p className="mb-4">
            We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated date.
          </p>

          <h2 className="text-2xl font-semibold text-[#064e3b] mb-4 mt-8">9. Contact Us</h2>
          <p className="mb-4">
            For any privacy-related questions, contact us at: <br />
            📧 <a href="mailto:ash.tahir13@gmail.com" className="text-[#10b981] hover:underline">ash.tahir13@gmail.com</a>
          </p>
        </div>
      </div>
    </div>
  );
}
