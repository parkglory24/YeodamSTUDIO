
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  siteTitle: string;
}

const Layout: React.FC<LayoutProps> = ({ children, siteTitle }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { name: 'INDEX', path: '/' },
    { name: 'WORKS', path: '/portfolio' },
    { name: 'ABOUT', path: '/about' },
    { name: 'CONTACT', path: '/contact' },
  ];

  const isAdmin = location.pathname.startsWith('/admin');

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Header - White Cube Style */}
      <header className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-sm border-b border-gray-50">
        <div className="max-w-[1800px] mx-auto px-10 h-24 flex items-center justify-between">
          <Link to="/" className="text-sm font-light tracking-[0.4em] uppercase">
            {siteTitle.split('(')[0].trim()}
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-16">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-[11px] tracking-[0.3em] uppercase transition-all duration-500 hover:text-gray-400 ${
                  location.pathname === link.path ? 'font-medium' : 'font-light'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Action buttons */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/admin" className="text-[10px] uppercase tracking-[0.2em] font-light text-gray-300 hover:text-black transition-colors">
              ADMIN
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={20} strokeWidth={1} /> : <Menu size={20} strokeWidth={1} />}
          </button>
        </div>
      </header>

      {/* Mobile Nav Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white flex flex-col items-center justify-center space-y-12 cinematic-reveal">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="text-2xl font-light tracking-[0.5em] uppercase"
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}

      {/* Main Content */}
      <main className="flex-grow pt-24">
        {children}
      </main>

      {/* Footer - Minimalistic */}
      {!isAdmin && (
        <footer className="bg-white py-32 px-10 border-t border-gray-50">
          <div className="max-w-[1800px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-20">
            <div className="col-span-1 md:col-span-2">
              <h2 className="text-lg font-light tracking-[0.4em] mb-10 uppercase">{siteTitle}</h2>
              <p className="text-gray-400 text-xs tracking-wider max-w-xs leading-8 font-light">
                여담스튜디오는 여백의 미학을 추구합니다. <br />
                우리의 프레임은 이야기가 숨 쉬는 공간입니다.
              </p>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-[10px] uppercase tracking-[0.3em] font-medium text-gray-300 mb-8">Navigation</h3>
              {navLinks.map(link => (
                <Link key={link.path} to={link.path} className="block text-xs font-light tracking-widest hover:text-gray-400 transition-colors uppercase">
                  {link.name}
                </Link>
              ))}
            </div>

            <div className="space-y-4">
              <h3 className="text-[10px] uppercase tracking-[0.3em] font-medium text-gray-300 mb-8">Contact</h3>
              <p className="text-xs font-light tracking-widest text-gray-400">info@yeodam.com</p>
              <p className="text-xs font-light tracking-widest text-gray-400">02-1234-5678</p>
              <div className="pt-4 flex space-x-6">
                <a href="#" className="text-[10px] font-medium tracking-widest hover:text-gray-400 transition-all uppercase">Instagram</a>
                <a href="#" className="text-[10px] font-medium tracking-widest hover:text-gray-400 transition-all uppercase">Vimeo</a>
              </div>
            </div>
          </div>
          
          <div className="max-w-[1800px] mx-auto mt-40 flex flex-col md:flex-row justify-between items-center opacity-30">
            <p className="text-[9px] uppercase tracking-[0.4em] font-light">© 2024 YEODAM. ALL RIGHTS RESERVED.</p>
            <p className="text-[9px] uppercase tracking-[0.4em] font-light mt-4 md:mt-0">YEODAM STUDIO — SEOUL</p>
          </div>
        </footer>
      )}
    </div>
  );
};

export default Layout;
