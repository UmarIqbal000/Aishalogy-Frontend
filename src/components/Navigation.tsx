import { Link, useLocation } from 'react-router-dom';

export default function Navigation() {
  const location = useLocation();

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Courses', path: '/courses' },
    { label: 'Skincare Quiz', path: '/quiz' },
    { label: 'Magazine', path: '/magazine' },
  ];

  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/' || location.pathname === '/home';
    }
    return location.pathname === path;
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-[#E8F6F3] transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center space-x-2 group"
          >
            <img src="/aishalogy-logo.png" alt="Aishalogy Logo" className="w-10 h-10 object-contain" />
            <span className="text-2xl font-sans text-[#064e3b] font-semibold">
              Aishalogy
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm font-medium transition-all duration-300 relative group ${
                  isActive(item.path)
                    ? 'text-[#10b981]'
                    : 'text-[#064e3b] hover:text-[#10b981]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute -bottom-1 left-0 w-full h-0.5 bg-[#10b981] transition-transform duration-300 ${
                    isActive(item.path)
                      ? 'scale-x-100'
                      : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </Link>
            ))}
          </div>

          <Link 
            to="/quiz"
            className="hidden md:block px-6 py-2.5 bg-gradient-to-r from-[#10b981] to-[#064e3b] text-white rounded-full font-medium text-sm hover:shadow-lg hover:shadow-[#10b981]/30 transition-all duration-300 hover:scale-105"
          >
            Get Started
          </Link>

          <button className="md:hidden p-2">
            <div className="w-6 h-5 flex flex-col justify-between">
              <span className="w-full h-0.5 bg-[#064e3b] rounded"></span>
              <span className="w-full h-0.5 bg-[#064e3b] rounded"></span>
              <span className="w-full h-0.5 bg-[#064e3b] rounded"></span>
            </div>
          </button>
        </div>
      </div>
    </nav>
  );
}
