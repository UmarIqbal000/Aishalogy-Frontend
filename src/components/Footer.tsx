import { useState } from 'react';
import { Instagram, Twitter, Facebook, Mail, CheckCircle, X } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !email.includes('@')) {
      return;
    }

    // Open mailto link to send email to ash.tahir13@gmail.com
    const subject = encodeURIComponent('Newsletter Subscription');
    const body = encodeURIComponent(`New newsletter subscription request from: ${email}`);
    window.open(`mailto:ash.tahir13@gmail.com?subject=${subject}&body=${body}`, '_blank');

    // Show success banner
    setShowSuccess(true);
    setEmail('');

    // Auto-hide after 5 seconds
    setTimeout(() => {
      setShowSuccess(false);
    }, 5000);
  };

  return (
    <>
      {/* Success Banner */}
      {showSuccess && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 animate-fade-in-down">
          <div className="bg-gradient-to-r from-[#10b981] to-[#064e3b] text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center space-x-4">
            <CheckCircle className="w-6 h-6 flex-shrink-0" />
            <div>
              <p className="font-semibold">Subscribed to Newsletter!</p>
              <p className="text-sm text-white/80">Thank you for subscribing to Aishalogy.</p>
            </div>
            <button 
              onClick={() => setShowSuccess(false)}
              className="ml-4 p-1 hover:bg-white/20 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      <footer className="bg-[#064e3b] text-white">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="mb-4">
                <h3 className="text-2xl font-sans">Aishalogy</h3>
              </div>
              <p className="text-[#ecfdf5] text-sm leading-relaxed">
                Science-backed skincare intelligence for your best skin journey.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-[#ecfdf5]">
                <li>
                  <Link to="/about" className="hover:text-[#10b981] transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/courses" className="hover:text-[#10b981] transition-colors">
                    Courses
                  </Link>
                </li>
                <li>
                  <Link to="/quiz" className="hover:text-[#10b981] transition-colors">
                    Take Quiz
                  </Link>
                </li>
                <li>
                  <Link to="/magazine" className="hover:text-[#10b981] transition-colors">
                    Magazine
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-[#ecfdf5]">
                <li>
                  <Link to="/privacy" className="hover:text-[#10b981] transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="hover:text-[#10b981] transition-colors">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link to="/cookies" className="hover:text-[#10b981] transition-colors">
                    Cookie Policy
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Stay Connected</h4>
              <div className="flex space-x-4 mb-6">
                <a
                  href="#"
                  className="w-10 h-10 bg-[#10b981]/20 rounded-full flex items-center justify-center hover:bg-[#10b981] transition-all duration-300 hover:scale-110"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-[#10b981]/20 rounded-full flex items-center justify-center hover:bg-[#10b981] transition-all duration-300 hover:scale-110"
                >
                  <Twitter className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-[#10b981]/20 rounded-full flex items-center justify-center hover:bg-[#10b981] transition-all duration-300 hover:scale-110"
                >
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
              <form onSubmit={handleSubscribe} className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  required
                  className="w-full px-4 py-2.5 bg-white/10 border border-[#10b981]/30 rounded-full text-sm placeholder:text-[#ecfdf5]/60 focus:outline-none focus:border-[#10b981]"
                />
                <button 
                  type="submit"
                  className="absolute right-1 top-1/2 -translate-y-1/2 w-8 h-8 bg-[#10b981] rounded-full flex items-center justify-center hover:bg-[#10b981]/80 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>

          <div className="pt-8 border-t border-[#10b981]/20 text-center text-sm text-[#ecfdf5]">
            <p>&copy; 2026 Aisalogy. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes fade-in-down {
          from {
            opacity: 0;
            transform: translate(-50%, -20px);
          }
          to {
            opacity: 1;
            transform: translate(-50%, 0);
          }
        }
        .animate-fade-in-down {
          animation: fade-in-down 0.3s ease-out;
        }
      `}</style>
    </>
  );
}
