import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, Award } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const EDUCATION = [
  {
    school: '鲁汶大学',
    schoolEn: 'KU Leuven · Catholic University of Leuven',
    degree: '计算机科学 · 工程硕士',
    period: '2025.09 — 2027.06',
    note: '海外 QS 前 100',
    side: 'left' as const,
    offsetY: 0,
    icon: <GraduationCap className="w-4 h-4" />,
  },
  {
    school: '马来亚大学',
    schoolEn: 'University of Malaya',
    degree: '计算机系统与网络 · 理学学士',
    period: '2021.09 — 2025.06',
    note: 'GPA: 3.64/4.0 · 连续三年院长荣誉榜 (Dean\'s List)',
    side: 'right' as const,
    offsetY: 60,
    icon: <Award className="w-4 h-4" />,
  },
];

export default function EducationTimeline() {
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
          rotation: isLeft ? -3 : 3,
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
      id="education"
      className="relative w-full py-[80px] md:py-[120px] bg-cyber-black"
    >
      <div className="max-w-[1200px] mx-auto px-4 md:px-12">
        {/* Section title */}
        <div className="text-center mb-16 md:mb-20">
          <span className="font-mono text-sm text-cyber-amber tracking-wider uppercase">
            {'>'} EDUCATION
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-cyber-white mt-3">
            教育经历
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {EDUCATION.map((edu, i) => (
            <div
              key={edu.school}
              className={`lg:col-span-5 ${edu.side === 'right' ? 'lg:col-start-8' : ''}`}
              style={{ marginTop: typeof window !== 'undefined' && window.innerWidth >= 1024 ? edu.offsetY : 0 }}
            >
              <div
                ref={(el) => { cardsRef.current[i] = el; }}
                className="bg-cyber-surface border border-cyber-border rounded-sm p-6 md:p-8 opacity-0 hover:border-cyber-amber/40 transition-colors duration-300"
              >
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-cyber-green">{edu.icon}</span>
                  <span className="font-mono text-xs text-cyber-green tracking-wide">
                    {edu.period}
                  </span>
                </div>

                <h3 className="font-display text-xl md:text-2xl font-bold text-cyber-white mb-1">
                  {edu.school}
                </h3>
                <p className="font-mono text-xs text-cyber-darkGray mb-4">
                  {edu.schoolEn}
                </p>

                <p className="font-sans text-base text-cyber-gray mb-4">
                  {edu.degree}
                </p>

                <div className="inline-block px-3 py-1 border border-cyber-amber/30 rounded-sm">
                  <span className="font-mono text-xs text-cyber-amber">
                    {edu.note}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
