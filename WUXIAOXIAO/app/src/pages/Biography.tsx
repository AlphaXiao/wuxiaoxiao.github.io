import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Link } from 'react-router';
import { useLanguage } from '../context/LanguageContext';
import {
  Coffee, Trophy, BookOpen, Heart, Mail,
  Terminal, Shield, Star, Target, ArrowRight,
  GraduationCap
} from 'lucide-react';

function HandArrow({ className = '', style = {} }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 60 30" className={className} style={style} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M5 15 Q20 5, 35 15 T55 10" />
      <path d="M48 5 L55 10 L48 15" />
    </svg>
  );
}

function DoodleBox({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    gsap.fromTo(ref.current, { opacity: 0, y: 30, scale: 0.95 }, {
      opacity: 1, y: 0, scale: 1, duration: 0.8, ease: 'back.out(1.2)',
      delay, scrollTrigger: { trigger: ref.current, start: 'top 90%', toggleActions: 'play none none none' }
    });
  }, [delay]);
  return <div ref={ref} className={`opacity-0 ${className}`}>{children}</div>;
}

export default function Biography() {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const titleRef = useRef<HTMLHeadingElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    gsap.fromTo(titleRef.current, { opacity: 0, y: -30 }, { opacity: 1, y: 0, duration: 1, ease: 'power2.out', delay: 0.2 });
    gsap.fromTo(centerRef.current, { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 1.2, ease: 'back.out(1.5)', delay: 0.5 });
  }, []);

  const t = isEn ? {
    title: 'About me', subtitle: 'Self-introduction',
    whoAmI: 'WHO I AM',
    whoText: `Hi, I'm Xiaoxiao Wu — a cybersecurity researcher at KU Leuven (QS Top 100). B.Sc. from University of Malaya (GPA 3.64/4.0, Dean's List ×3). First author of ThreatSage (ICASSP, CCF-B). Huawei ICT 2023-2024 World #1. Experienced in incident response, vulnerability management, and penetration testing.`,
    phdBanner: '🎓 Seeking PhD positions in Cybersecurity · Open to collaboration!',
    honour: 'HONOUR',
    honourItems: [
      '1st Place, Huawei ICT Competition 2023-2024 World Finals (Network)',
      '1st Place, Huawei ICT 2023-2024 Asia Regional (Network)',
      'HCIP-Datacom (Huawei Certified ICT Professional)',
      'CCNP Route & Switch (Cisco Certified Network Professional)',
      'IELTS 7.5 (Listening 8.5, Writing 7)',
    ],
    personality: 'PERSONALITY',
    mbti: 'MBTI', mbtiShort: 'ENFJ', mbtiName: 'Protagonist',
    mbtiTraits: ['Charismatic', 'Empathetic', 'Strategic', 'Inspiring', 'Organized'],
    mbtiDesc: 'ENFJs excel in research leadership and cross-functional collaboration. Their natural ability to inspire teams, communicate complex ideas clearly, and maintain big-picture vision makes them highly effective in both academic research and professional environments.',
    myLife: 'MY LIFE',
    myLifeText: `When I'm not hunting bugs or analyzing packets, you'll find me exploring new cities, trying different cuisines, or diving into the latest tech trends. I believe in continuous learning — every vulnerability teaches something new. Pets, coffee, and good code are my daily essentials.`,
    orbitLabels: ['ADAPTABLE', 'ANALYTICAL', 'CREATIVE', 'PERSISTENT'],
    viewFull: 'View Full Details →',
    contactMe: 'Contact Me',
  } : {
    title: '关于我', subtitle: '自我介绍',
    whoAmI: '我是谁',
    whoText: `你好，我是武筱筱 — 鲁汶大学（QS前100）网络安全方向研究生。本科毕业于马来亚大学（GPA 3.64/4.0，连续三年院长荣誉榜）。ThreatSage 论文第一作者（ICASSP, CCF-B）。华为 ICT 2023-2024 世界赛第一名。拥有丰富的应急响应、漏洞管理和渗透测试实战经验。`,
    phdBanner: '🎓 正在寻找网络安全方向的 PhD 岗位 · 欢迎合作交流！',
    honour: '荣誉与认证',
    honourItems: [
      '华为 ICT 大赛 2023-2024 世界赛第一名（网络赛道）',
      '华为 ICT 大赛 2023-2024 亚洲区域赛第一名',
      '华为认证 ICT 高级工程师（HCIP数通）',
      '思科认证高级工程师（CCNP路由交换）',
      '雅思 7.5（听力 8.5，写作 7）',
    ],
    personality: '性格标签',
    mbti: 'MBTI', mbtiShort: 'ENFJ', mbtiName: '主人公型',
    mbtiTraits: ['富有魅力', '善解人意', '战略思维', '善于激励', '有条理'],
    mbtiDesc: 'ENFJ 在研究领导力和跨职能协作方面表现出色。他们天生具备激励团队、清晰传达复杂概念、并保持全局视野的能力，这使他们无论是在学术研究还是职业环境中都极具效率和影响力。',
    myLife: '我的生活',
    myLifeText: `不写代码的时候，你会看到我探索新城市、品尝不同美食、研究最新技术趋势。我相信持续学习的力量——每一个漏洞都能教会我新的东西。宠物、咖啡和优雅的代码是我每天的必需品。`,
    orbitLabels: ['适应力强', '善于分析', '富有创意', '坚持不懈'],
    viewFull: '查看完整详情 →',
    contactMe: '联系我',
  };

  return (
    <div
      className="min-h-screen relative overflow-hidden"
      style={{
        backgroundColor: '#f5f1eb',
        backgroundImage: `
          repeating-linear-gradient(0deg, transparent, transparent 31px, rgba(0,0,0,0.03) 32px),
          repeating-linear-gradient(90deg, transparent, transparent 31px, rgba(0,0,0,0.03) 32px)
        `,
        backgroundSize: '32px 32px',
      }}
    >
      {/* Paper noise */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.015]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: '128px 128px',
        }}
      />

      <div className="absolute top-0 left-0 right-0 h-4 bg-white" style={{
        clipPath: 'polygon(0% 0%, 5% 80%, 10% 20%, 15% 70%, 20% 30%, 25% 60%, 30% 25%, 35% 75%, 40% 20%, 45% 65%, 50% 30%, 55% 70%, 60% 25%, 65% 60%, 70% 35%, 75% 65%, 80% 20%, 85% 70%, 90% 30%, 95% 60%, 100% 0%, 100% 100%, 0% 100%)',
      }} />

      <div className="relative z-10 max-w-[1100px] mx-auto px-4 md:px-8 pt-20 pb-24">

        {/* Title */}
        <div className="text-center mb-8 md:mb-10 relative">
          <h1 ref={titleRef} className="opacity-0 text-4xl sm:text-5xl md:text-7xl font-bold text-gray-800 tracking-tight"
            style={{ fontFamily: "'Caveat', 'Brush Script MT', cursive" }}>
            {t.title}
          </h1>
          <p className="text-base md:text-xl text-gray-500 mt-2 tracking-[0.3em] uppercase"
            style={{ fontFamily: "'Caveat', cursive" }}>{t.subtitle}</p>
          <div className="hidden md:block absolute -top-2 right-[15%] text-gray-400 opacity-40 rotate-12">
            <Coffee className="w-8 h-8" strokeWidth={1.5} />
          </div>
        </div>

        {/* PhD Banner — warm brown to match paper bg */}
        <DoodleBox delay={0.15} className="mb-6 md:mb-8">
          <div className="relative bg-[#e8ddd0]/80 backdrop-blur rounded-2xl p-3 md:p-4 border border-[#c4b49a]/40 shadow-sm flex flex-col sm:flex-row items-center gap-3"
            style={{ boxShadow: '2px 2px 0 rgba(139,119,101,0.1)' }}>
            <div className="absolute -inset-[1px] border border-dashed border-[#c4b49a]/30 rounded-2xl pointer-events-none" />
            <GraduationCap className="w-5 h-5 md:w-6 md:h-6 text-[#8b7765] flex-shrink-0" />
            <p className="text-sm md:text-base text-[#5c4d3c] font-medium text-center sm:text-left">{t.phdBanner}</p>
            <a href="mailto:xhyhwxx202509@126.com" className="sm:ml-auto flex-shrink-0 px-4 py-1.5 bg-[#8b7765] text-white rounded-full text-xs font-medium hover:bg-[#6d5e4f] transition-colors flex items-center gap-1">
              <Mail className="w-3 h-3" /> {t.contactMe}
            </a>
          </div>
        </DoodleBox>

        {/* Main grid — stacks on mobile, 3-col on lg */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-6 lg:gap-8 items-start">

          {/* LEFT: WHO I AM + HONOUR */}
          <div className="lg:col-span-4 space-y-5 md:space-y-6">
            <DoodleBox delay={0.3}>
              <div id="whoami" className="relative bg-white/80 backdrop-blur rounded-2xl p-4 md:p-6 border-2 border-gray-800/10 shadow-sm"
                style={{ transform: 'rotate(-1deg)', boxShadow: '3px 3px 0 rgba(0,0,0,0.06)' }}>
                <div className="absolute -inset-[2px] border-2 border-dashed border-gray-300/50 rounded-2xl pointer-events-none" />
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-lg md:text-xl font-bold text-gray-800" style={{ fontFamily: "'Caveat', cursive" }}># {t.whoAmI}</span>
                  <Coffee className="w-4 h-4 text-gray-400" strokeWidth={1.5} />
                </div>
                <p className="text-[13px] md:text-sm text-gray-600 leading-relaxed">{t.whoText}</p>
                <svg className="w-full h-3 mt-3 opacity-20" viewBox="0 0 200 10">
                  <path d="M0 5 Q50 0, 100 5 T200 5" stroke="currentColor" strokeWidth="2" fill="none" className="text-gray-800" />
                </svg>
              </div>
            </DoodleBox>

            <DoodleBox delay={0.5}>
              <div id="honour" className="relative bg-amber-50/60 backdrop-blur rounded-2xl p-4 md:p-6 border-2 border-amber-800/10 shadow-sm"
                style={{ transform: 'rotate(0.5deg)', boxShadow: '3px 3px 0 rgba(217,119,6,0.08)' }}>
                <div className="absolute -inset-[2px] border-2 border-dashed border-amber-300/40 rounded-2xl pointer-events-none" />
                <div className="flex items-center gap-2 mb-3">
                  <Trophy className="w-4 h-4 md:w-5 md:h-5 text-amber-600" strokeWidth={1.5} />
                  <span className="text-lg md:text-xl font-bold text-gray-800" style={{ fontFamily: "'Caveat', cursive" }}># {t.honour}</span>
                </div>
                <ul className="space-y-2">
                  {t.honourItems.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-[13px] md:text-sm text-gray-600">
                      <Star className="w-3 h-3 md:w-3.5 md:h-3.5 text-amber-500 mt-0.5 flex-shrink-0" strokeWidth={2} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </DoodleBox>
          </div>

          {/* CENTER: Avatar + MY LIFE */}
          <div className="lg:col-span-4 flex flex-col items-center">
            <div ref={centerRef} className="opacity-0 relative w-full max-w-[320px] md:max-w-[360px] aspect-square mb-6 md:mb-8">
              {t.orbitLabels.map((label, i) => {
                const positions = [{ top: '5%', left: '10%' }, { top: '8%', right: '5%' }, { bottom: '15%', right: '0%' }, { bottom: '10%', left: '5%' }];
                const rotations = [-8, 5, -3, 6];
                return (
                  <div key={label} className="absolute z-20" style={{ ...positions[i], transform: `rotate(${rotations[i]}deg)` }}>
                    <span className="inline-block px-2 md:px-3 py-1 bg-white/90 backdrop-blur rounded-full text-xs md:text-sm font-bold text-gray-700 border border-gray-200 shadow-sm whitespace-nowrap"
                      style={{ fontFamily: "'Caveat', cursive", fontSize: 'clamp(0.75rem, 2vw, 1.1rem)' }}>{label}</span>
                  </div>
                );
              })}
              <HandArrow className="absolute w-10 md:w-12 h-5 md:h-6 text-gray-400 opacity-40 top-[18%] left-[28%]" style={{ transform: 'rotate(-30deg)' }} />
              <HandArrow className="absolute w-10 md:w-12 h-5 md:h-6 text-gray-400 opacity-40 top-[20%] right-[25%]" style={{ transform: 'rotate(200deg) scaleX(-1)' }} />
              <HandArrow className="absolute w-10 md:w-12 h-5 md:h-6 text-gray-400 opacity-40 bottom-[22%] right-[22%]" style={{ transform: 'rotate(120deg)' }} />
              <HandArrow className="absolute w-10 md:w-12 h-5 md:h-6 text-gray-400 opacity-40 bottom-[20%] left-[25%]" style={{ transform: 'rotate(60deg) scaleY(-1)' }} />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  <div className="w-36 h-36 sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-full border-[3px] border-gray-800/20 overflow-hidden shadow-lg"
                    style={{ boxShadow: '4px 4px 0 rgba(0,0,0,0.08), inset 0 0 20px rgba(0,0,0,0.05)' }}>
                    <img src="/avatar.jpg" alt={isEn ? 'Xiaoxiao Wu' : '武筱筱'} className="w-full h-full object-cover" />
                  </div>
                  <div className="absolute -inset-3 border-2 border-dashed border-gray-300/40 rounded-full pointer-events-none" />
                  <div className="absolute -inset-6 border border-gray-200/30 rounded-full pointer-events-none" />
                </div>
              </div>
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-center">
                <p className="text-xl md:text-2xl font-bold text-gray-800" style={{ fontFamily: "'Caveat', cursive" }}>{isEn ? 'Xiaoxiao Wu' : '武筱筱'}</p>
                <p className="text-[10px] md:text-xs text-gray-500 mt-0.5">{isEn ? 'Cybersecurity Researcher' : '网络安全研究员'}</p>
              </div>
            </div>

            <DoodleBox delay={0.7} className="w-full max-w-[320px] md:max-w-[360px]">
              <div id="mylife" className="relative bg-green-50/50 backdrop-blur rounded-2xl p-4 md:p-5 border-2 border-green-800/10 shadow-sm"
                style={{ transform: 'rotate(-0.5deg)', boxShadow: '3px 3px 0 rgba(34,197,94,0.08)' }}>
                <div className="absolute -inset-[2px] border-2 border-dashed border-green-300/40 rounded-2xl pointer-events-none" />
                <div className="flex items-center gap-2 mb-3">
                  <Heart className="w-4 h-4 text-green-600" strokeWidth={1.5} />
                  <span className="text-lg md:text-xl font-bold text-gray-800" style={{ fontFamily: "'Caveat', cursive" }}># {t.myLife}</span>
                </div>
                <p className="text-[13px] md:text-sm text-gray-600 leading-relaxed">{t.myLifeText}</p>
              </div>
            </DoodleBox>
          </div>

          {/* RIGHT: PERSONALITY + SKILLS */}
          <div className="lg:col-span-4 space-y-5 md:space-y-6">
            <DoodleBox delay={0.4}>
              <div id="personality" className="relative bg-blue-50/50 backdrop-blur rounded-2xl p-4 md:p-6 border-2 border-blue-800/10 shadow-sm"
                style={{ transform: 'rotate(1deg)', boxShadow: '3px 3px 0 rgba(37,99,235,0.08)' }}>
                <div className="absolute -inset-[2px] border-2 border-dashed border-blue-300/40 rounded-2xl pointer-events-none" />
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Target className="w-4 h-4 md:w-5 md:h-5 text-blue-600" strokeWidth={1.5} />
                    <span className="text-lg md:text-xl font-bold text-gray-800" style={{ fontFamily: "'Caveat', cursive" }}># {t.personality}</span>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] md:text-xs text-gray-400 uppercase tracking-wider">{t.mbti}</p>
                    <p className="text-xl md:text-2xl font-bold text-blue-600" style={{ fontFamily: "'Caveat', cursive" }}>{t.mbtiShort}</p>
                    <p className="text-[10px] md:text-xs text-gray-500">{t.mbtiName}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5 md:gap-2 mb-3">
                  {t.mbtiTraits.map((trait) => (
                    <span key={trait} className="px-2.5 md:px-3 py-1 bg-white/80 rounded-full text-xs md:text-sm text-gray-600 border border-gray-200 shadow-sm"
                      style={{ fontFamily: "'Caveat', cursive" }}>{trait}</span>
                  ))}
                </div>
                <p className="text-[11px] md:text-[12px] text-gray-500 leading-relaxed border-t border-blue-200/40 pt-2">{t.mbtiDesc}</p>
              </div>
            </DoodleBox>
          </div>
        </div>

        {/* Bottom CTA */}
        <DoodleBox delay={0.9} className="mt-8 md:mt-12 flex justify-center">
          <Link to="/detail" className="group inline-flex items-center gap-3 px-6 md:px-8 py-3 md:py-4 bg-gray-800 text-white rounded-2xl text-base md:text-lg font-bold hover:bg-gray-700 transition-all duration-300 shadow-lg hover:shadow-xl"
            style={{ fontFamily: "'Caveat', cursive", boxShadow: '4px 4px 0 rgba(0,0,0,0.15)', transform: 'rotate(-1deg)' }}>
            <span>{t.viewFull}</span>
            <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </DoodleBox>

        {/* Bottom doodles */}
        <div className="mt-8 md:mt-12 flex items-center justify-center gap-4 md:gap-8 opacity-15 text-gray-600">
          <Terminal className="w-4 h-4 md:w-6 md:h-6" strokeWidth={1.5} />
          <Shield className="w-4 h-4 md:w-5 md:h-5" strokeWidth={1.5} />
          <Coffee className="w-4 h-4 md:w-5 md:h-5" strokeWidth={1.5} />
          <BookOpen className="w-4 h-4 md:w-5 md:h-5" strokeWidth={1.5} />
          <Trophy className="w-4 h-4 md:w-5 md:h-5" strokeWidth={1.5} />
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-4 bg-white" style={{
        clipPath: 'polygon(0% 100%, 5% 20%, 10% 80%, 15% 30%, 20% 70%, 25% 40%, 30% 75%, 35% 25%, 40% 80%, 45% 35%, 50% 70%, 55% 30%, 60% 75%, 65% 40%, 70% 65%, 75% 35%, 80% 80%, 85% 30%, 90% 70%, 95% 40%, 100% 100%, 100% 0%, 0% 0%)',
      }} />

      <style>{`@import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400;500;600;700&display=swap');`}</style>
    </div>
  );
}
