import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Building2, Code2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const EXPERIENCE = [
  {
    company: '益博睿征信（Experian）',
    companyEn: 'Experian · 马来西亚吉隆坡分部',
    role: '应急响应实习生 · 漏洞管理',
    period: '2023.07 — 2024.01',
    location: '吉隆坡',
    side: 'left' as const,
    offsetY: 0,
    icon: <Building2 className="w-4 h-4" />,
    duties: [
      '使用 Nessus、Nmap 等工具对企业资产进行周期性漏洞扫描',
      '梳理 Web 与系统漏洞清单，按高危、中危、低危完成漏洞分级与优先级划分',
      '协助部门经理完成漏洞验证、风险分析、评估报告输出',
      '参与日志核查与安全告警排查',
    ],
  },
  {
    company: 'Fusionex Group',
    companyEn: '马来西亚头部跨国科技企业',
    role: '全栈开发实习生',
    period: '2022.07 — 2022.10',
    location: '吉隆坡',
    side: 'right' as const,
    offsetY: 60,
    icon: <Code2 className="w-4 h-4" />,
    duties: [
      '参与保密电商平台项目全栈开发，基于 React.js、Vue.js 完成前端模块',
      '通过 MongoDB 与 RESTful 规范实现高效 CRUD 数据操作',
      '负责功能测试与上线前校验，编写标准化测试用例与 Bug 报告',
      '参与发布前安全合规检查，保障平台交付质量',
    ],
  },
];

export default function WorkExperience() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const cards = cardsRef.current.filter(Boolean);
    if (cards.length === 0) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
    });

    cards.forEach((card, i) => {
      const isLeft = i === 0;
      tl.fromTo(
        card,
        {
          x: isLeft ? -100 : 100,
          rotation: isLeft ? -2 : 2,
          opacity: 0,
        },
        {
          x: 0,
          rotation: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'back.out(1.2)',
        },
        i * 0.15
      );
    });

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative w-full py-[80px] md:py-[120px] bg-cyber-black"
    >
      <div className="max-w-[1200px] mx-auto px-4 md:px-12">
        {/* Section title */}
        <div className="text-center mb-16 md:mb-20">
          <span className="font-mono text-sm text-cyber-amber tracking-wider uppercase">
            {'>'} EXPERIENCE
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-cyber-white mt-3">
            职业经历
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {EXPERIENCE.map((exp, i) => (
            <div
              key={exp.company}
              className={`lg:col-span-5 ${exp.side === 'right' ? 'lg:col-start-8' : ''}`}
              style={{ marginTop: typeof window !== 'undefined' && window.innerWidth >= 1024 ? exp.offsetY : 0 }}
            >
              <div
                ref={(el) => { cardsRef.current[i] = el; }}
                className="bg-cyber-surface border border-cyber-border rounded-sm p-6 md:p-8 opacity-0 hover:border-cyber-green/40 transition-colors duration-300"
              >
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-cyber-green">{exp.icon}</span>
                  <span className="font-mono text-xs text-cyber-green tracking-wide">
                    {exp.period}
                  </span>
                </div>

                <h3 className="font-display text-lg md:text-xl font-bold text-cyber-amber mb-1">
                  {exp.company}
                </h3>
                <p className="font-mono text-[11px] text-cyber-darkGray mb-3">
                  {exp.companyEn}
                </p>

                <p className="font-sans text-sm text-cyber-white font-medium mb-4">
                  {exp.role}
                </p>

                <ul className="space-y-2">
                  {exp.duties.map((duty, di) => (
                    <li key={di} className="flex items-start gap-2 text-sm text-cyber-gray leading-relaxed">
                      <span className="text-cyber-amber mt-1.5 flex-shrink-0">·</span>
                      <span>{duty}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
