import { Sparkles } from 'lucide-react';

type Page = 'home' | 'about' | 'courses' | 'quiz' | 'magazine';

interface NavigationProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

export default function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const navItems: { label: string; page: Page }[] = [
    { label: 'Home', page: 'home' },
    { label: 'About', page: 'about' },
    { label: 'Courses', page: 'courses' },
    { label: 'Skincare Quiz', page: 'quiz' },
    { label: 'Magazine', page: 'magazine' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-[#E8F6F3] transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center space-x-2 group"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-[#6FB5B0] to-[#1A3C40] rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-['Playfair_Display'] text-[#1A3C40] font-semibold">
              Aishalogy
            </span>
          </button>

          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.page}
                onClick={() => onNavigate(item.page)}
                className={`text-sm font-medium transition-all duration-300 relative group ${
                  currentPage === item.page
                    ? 'text-[#6FB5B0]'
                    : 'text-[#1A3C40] hover:text-[#6FB5B0]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute -bottom-1 left-0 w-full h-0.5 bg-[#6FB5B0] transition-transform duration-300 ${
                    currentPage === item.page
                      ? 'scale-x-100'
                      : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </button>
            ))}
          </div>

          <button className="hidden md:block px-6 py-2.5 bg-gradient-to-r from-[#6FB5B0] to-[#1A3C40] text-white rounded-full font-medium text-sm hover:shadow-lg hover:shadow-[#6FB5B0]/30 transition-all duration-300 hover:scale-105">
            Get Started
          </button>

          <button className="md:hidden p-2">
            <div className="w-6 h-5 flex flex-col justify-between">
              <span className="w-full h-0.5 bg-[#1A3C40] rounded"></span>
              <span className="w-full h-0.5 bg-[#1A3C40] rounded"></span>
              <span className="w-full h-0.5 bg-[#1A3C40] rounded"></span>
            </div>
          </button>
        </div>
      </div>
    </nav>
  );
}
