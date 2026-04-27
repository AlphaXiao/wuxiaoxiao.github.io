import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const NAV_EN = [
  { label: 'Biography', href: '/' },
  { label: 'Honour', href: '/detail#achievements' },
  { label: 'Publications', href: '/detail#research' },
  { label: 'Projects', href: '/detail#projects' },
  { label: 'Contact', href: '/detail#contact' },
];

const NAV_ZH = [
  { label: '简介', href: '/' },
  { label: '荣誉', href: '/detail#achievements' },
  { label: '论文', href: '/detail#research' },
  { label: '项目', href: '/detail#projects' },
  { label: '联系', href: '/detail#contact' },
];

export default function TopNav() {
  const location = useLocation();
  const { lang, setLang } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isEn = lang === 'en';
  const NAV_ITEMS = isEn ? NAV_EN : NAV_ZH;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    // Same-page anchor: if already on the target page, scroll directly
    if (href.includes('#')) {
      const [path, hash] = href.split('#');
      if (location.pathname === path && hash) {
        e.preventDefault();
        const el = document.getElementById(hash);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY - 80;
          window.scrollTo({ top, behavior: 'smooth' });
        }
        setMobileOpen(false);
        return;
      }
    }
    setMobileOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-[#fdfbf7]/90 backdrop-blur-md shadow-sm border-b border-[#e8ddd0]/50' : 'bg-[#f5efe6]/70 backdrop-blur-sm'
    }`}>
      <div className="max-w-[1200px] mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-14">
          <Link to="/" className="font-display text-base font-semibold text-[#5c4d3c] hover:text-[#8b7765] transition-colors">
            {isEn ? 'Xiaoxiao Wu' : '武筱筱'}
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200 text-[#7a6b5d] hover:text-[#5c4d3c] hover:bg-[#e8ddd0]/50"
              >
                {item.label}
              </Link>
            ))}

            {/* Language Switcher */}
            <div className="ml-3 flex items-center border-l border-[#d4c5b0]/50 pl-3">
              <button onClick={() => setLang('en')}
                className={`px-2 py-1 text-xs font-medium rounded-l transition-colors ${lang === 'en' ? 'bg-[#8b7765] text-white' : 'bg-[#e8ddd0] text-[#7a6b5d] hover:text-[#5c4d3c]'}`}>
                EN
              </button>
              <button onClick={() => setLang('zh')}
                className={`px-2 py-1 text-xs font-medium rounded-r transition-colors ${lang === 'zh' ? 'bg-[#8b7765] text-white' : 'bg-[#e8ddd0] text-[#7a6b5d] hover:text-[#5c4d3c]'}`}>
                中文
              </button>
            </div>
          </div>

          <div className="flex items-center md:hidden gap-2">
            <div className="flex items-center">
              <button onClick={() => setLang('en')}
                className={`px-1.5 py-0.5 text-[10px] font-medium rounded-l transition-colors ${lang === 'en' ? 'bg-[#8b7765] text-white' : 'bg-[#e8ddd0] text-[#7a6b5d]'}`}>
                EN
              </button>
              <button onClick={() => setLang('zh')}
                className={`px-1.5 py-0.5 text-[10px] font-medium rounded-r transition-colors ${lang === 'zh' ? 'bg-[#8b7765] text-white' : 'bg-[#e8ddd0] text-[#7a6b5d]'}`}>
                中文
              </button>
            </div>
            <button onClick={() => setMobileOpen(!mobileOpen)} className="p-2 text-[#7a6b5d] hover:text-[#5c4d3c]">
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-[#fdfbf7]/95 backdrop-blur-md border-t border-[#e8ddd0]/50 px-4 py-3">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <Link key={item.label} to={item.href}
                onClick={(e) => { handleNavClick(e, item.href); setMobileOpen(false); }}
                className="px-3 py-2 rounded-md text-sm text-[#7a6b5d] hover:text-[#5c4d3c] hover:bg-[#e8ddd0]/30 transition-colors">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
