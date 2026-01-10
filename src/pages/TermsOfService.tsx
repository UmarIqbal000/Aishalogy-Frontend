import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function TermsOfService() {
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

        <h1 className="text-4xl font-serif text-[#064e3b] mb-4">Terms of Service</h1>
        <p className="text-gray-600 mb-8">Last Updated: 10th January 2026</p>

        <div className="prose prose-lg text-gray-700 max-w-none">
          <p className="mb-8">
            Welcome to aishalogy.com, operated by Aisha Tahir. By accessing or using this website, you agree to be bound by these Terms of Service.
          </p>

          <h2 className="text-2xl font-semibold text-[#064e3b] mb-4 mt-8">1. Acceptance of Terms</h2>
          <p className="mb-4">
            By using this website, you confirm that you have read, understood, and agreed to these Terms.
          </p>

          <h2 className="text-2xl font-semibold text-[#064e3b] mb-4 mt-8">2. Use of the Website</h2>
          <p className="mb-4">You agree to:</p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Use the website for lawful purposes only</li>
            <li>Not misuse, hack, or disrupt the website</li>
            <li>Not copy, distribute, or exploit content without permission</li>
          </ul>

          <h2 className="text-2xl font-semibold text-[#064e3b] mb-4 mt-8">3. Intellectual Property</h2>
          <p className="mb-4">
            All content on aishalogy.com, including text, graphics, logos, and design, is the intellectual property of Aisha Tahir, unless otherwise stated.
          </p>
          <p className="font-semibold text-[#064e3b] mb-4">Unauthorized use is strictly prohibited.</p>

          <h2 className="text-2xl font-semibold text-[#064e3b] mb-4 mt-8">4. User Content</h2>
          <p className="mb-4">If you submit any content:</p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>You grant us a non-exclusive right to use it</li>
            <li>You confirm it does not violate any laws or third-party rights</li>
          </ul>

          <h2 className="text-2xl font-semibold text-[#064e3b] mb-4 mt-8">5. Limitation of Liability</h2>
          <p className="mb-4">We are not responsible for:</p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Any indirect or consequential damages</li>
            <li>Losses arising from website downtime or errors</li>
            <li>Third-party actions or content</li>
          </ul>
          <p className="mb-4">Use the website at your own risk.</p>

          <h2 className="text-2xl font-semibold text-[#064e3b] mb-4 mt-8">6. Termination</h2>
          <p className="mb-4">
            We reserve the right to restrict or terminate access to the website without notice if these Terms are violated.
          </p>

          <h2 className="text-2xl font-semibold text-[#064e3b] mb-4 mt-8">7. Governing Law</h2>
          <p className="mb-4">
            These Terms shall be governed by and interpreted in accordance with the laws applicable in India.
          </p>

          <h2 className="text-2xl font-semibold text-[#064e3b] mb-4 mt-8">8. Changes to Terms</h2>
          <p className="mb-4">
            We may modify these Terms at any time. Continued use of the website means acceptance of updated Terms.
          </p>

          <h2 className="text-2xl font-semibold text-[#064e3b] mb-4 mt-8">9. Contact Information</h2>
          <p className="mb-4">
            📧 <a href="mailto:ash.tahir13@gmail.com" className="text-[#10b981] hover:underline">ash.tahir13@gmail.com</a>
          </p>
        </div>
      </div>
    </div>
  );
}
