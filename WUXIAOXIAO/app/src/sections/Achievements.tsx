import { useScrollReveal } from '../hooks/useScrollReveal';
import { Trophy, Award, Shield, FileText } from 'lucide-react';

const ACHIEVEMENTS = [
  {
    num: '01.',
    title: '华为 ICT 大赛 2023-2024',
    detail: '世界赛 Network Track 第一名 · 亚洲区域赛第一名 · 马来西亚国家赛第一名',
    icon: <Trophy className="w-4 h-4" />,
  },
  {
    num: '02.',
    title: '华为 HCIP 认证',
    detail: '认证 ICT 高级工程师（数通方向）',
    icon: <Shield className="w-4 h-4" />,
  },
  {
    num: '03.',
    title: '思科 CCNP 认证',
    detail: '认证高级工程师（路由交换方向）',
    icon: <Award className="w-4 h-4" />,
  },
  {
    num: '04.',
    title: '国际学术发表',
    detail: 'ICASSP (IEEE, CCF-B) 第一作者 · BEMIC 共同第一作者',
    icon: <FileText className="w-4 h-4" />,
  },
];

export default function Achievements() {
  const ref = useScrollReveal<HTMLElement>({
    y: 60,
    duration: 0.8,
    stagger: 0.12,
    childSelector: '.achievement-row',
  });

  return (
    <section
      ref={ref}
      id="achievements"
      className="relative w-full py-[80px] md:py-[120px] bg-cyber-black"
    >
      <div className="max-w-[1200px] mx-auto px-4 md:px-12">
        {/* Section title */}
        <div className="mb-12 md:mb-16">
          <span className="font-mono text-sm text-cyber-amber tracking-wider uppercase">
            {'>'} ACHIEVEMENTS
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-cyber-white mt-3">
            核心成就
          </h2>
        </div>

        {/* Achievement rows */}
        <div className="space-y-0">
          {ACHIEVEMENTS.map((ach) => (
            <div
              key={ach.num}
              className="achievement-row group flex items-start gap-4 md:gap-6 py-6 md:py-8 border-t border-cyber-border cursor-default transition-all duration-300 hover:bg-cyber-amber/[0.03] hover:pl-3"
            >
              <div className="flex-shrink-0 w-12 md:w-16">
                <span className="font-mono text-xl md:text-2xl font-bold text-cyber-darkGray group-hover:text-cyber-green transition-colors duration-300">
                  {ach.num}
                </span>
              </div>

              <div className="flex-shrink-0 mt-1 text-cyber-darkGray group-hover:text-cyber-amber transition-colors duration-300">
                {ach.icon}
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="font-display text-lg md:text-xl font-bold text-cyber-white group-hover:text-cyber-white transition-colors duration-300">
                  {ach.title}
                </h3>
                <p className="font-sans text-sm text-cyber-gray mt-1 leading-relaxed">
                  {ach.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
