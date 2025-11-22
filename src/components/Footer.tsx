import { Instagram, Twitter, Facebook, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#1A3C40] text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-['Playfair_Display'] mb-4">Aisalogy</h3>
            <p className="text-[#E8F6F3] text-sm leading-relaxed">
              Science-backed skincare intelligence for your best skin journey.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-[#E8F6F3]">
              <li>
                <a href="#" className="hover:text-[#6FB5B0] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#6FB5B0] transition-colors">
                  Courses
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#6FB5B0] transition-colors">
                  Take Quiz
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#6FB5B0] transition-colors">
                  Magazine
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-[#E8F6F3]">
              <li>
                <a href="#" className="hover:text-[#6FB5B0] transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#6FB5B0] transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#6FB5B0] transition-colors">
                  Cookie Policy
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Stay Connected</h4>
            <div className="flex space-x-4 mb-6">
              <a
                href="#"
                className="w-10 h-10 bg-[#6FB5B0]/20 rounded-full flex items-center justify-center hover:bg-[#6FB5B0] transition-all duration-300 hover:scale-110"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-[#6FB5B0]/20 rounded-full flex items-center justify-center hover:bg-[#6FB5B0] transition-all duration-300 hover:scale-110"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-[#6FB5B0]/20 rounded-full flex items-center justify-center hover:bg-[#6FB5B0] transition-all duration-300 hover:scale-110"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
            <div className="relative">
              <input
                type="email"
                placeholder="Your email"
                className="w-full px-4 py-2.5 bg-white/10 border border-[#6FB5B0]/30 rounded-full text-sm placeholder:text-[#E8F6F3]/60 focus:outline-none focus:border-[#6FB5B0]"
              />
              <button className="absolute right-1 top-1/2 -translate-y-1/2 w-8 h-8 bg-[#6FB5B0] rounded-full flex items-center justify-center hover:bg-[#6FB5B0]/80 transition-colors">
                <Mail className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-[#6FB5B0]/20 text-center text-sm text-[#E8F6F3]">
          <p>&copy; 2025 Aisalogy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
