import { useLanguage } from '../context/LanguageContext';

export default function MarqueeBackground() {
  const { lang } = useLanguage();
  const isEn = lang === 'en';

  const text = isEn
    ? "◆  Seeking PhD in Cybersecurity  ·  Open to collaboration  ·  xhyhwxx202509@126.com  ·  "
    : "◆  寻找网络安全方向 PhD  ·  欢迎合作与交流  ·  xhyhwxx202509@126.com  ·  ";

  const content = text.repeat(4);

  return (
    <div className="fixed inset-0 pointer-events-none z-[5] overflow-hidden flex items-center justify-center">
      {/* Single centered horizontal marquee */}
      <div
        className="absolute whitespace-nowrap select-none"
        style={{
          top: '50%',
          transform: 'translateY(-50%)',
          fontSize: 'clamp(1.8rem, 5.5vw, 4.5rem)',
          fontWeight: 700,
          letterSpacing: '0.02em',
          color: 'rgba(40, 30, 20, 0.03)',
          fontFamily: "'Inter', system-ui, sans-serif",
          animation: 'marqueeScroll 60s linear infinite',
          willChange: 'transform',
        }}
      >
        {content}
      </div>

      <style>{`
        @keyframes marqueeScroll {
          0% { transform: translate3d(0, -50%, 0); }
          100% { transform: translate3d(-50%, -50%, 0); }
        }
      `}</style>
    </div>
  );
}
