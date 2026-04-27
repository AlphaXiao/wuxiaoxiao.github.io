import { useState, useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import { FileText, Briefcase, Mail, Terminal, Github, Linkedin } from 'lucide-react';

interface Command {
  id: string;
  icon: React.ReactNode;
  label: string;
  lines: string[];
}

const COMMANDS: Command[] = [
  {
    id: 'research',
    icon: <FileText className="w-4 h-4" />,
    label: 'View Research',
    lines: ['> 研究者 / 网络安全 / 鲁汶大学', '> 第一作者 · ICASSP (IEEE) · CCF-B', '> ThreatSage: LLM 蓝队防御基准测试'],
  },
  {
    id: 'experience',
    icon: <Briefcase className="w-4 h-4" />,
    label: 'View Experience',
    lines: ['> 应急响应 / 漏洞管理 / 全栈开发', '> Experian · Fusionex Group', '> 华为 ICT 大赛 2023-2024 全球第一'],
  },
  {
    id: 'contact',
    icon: <Mail className="w-4 h-4" />,
    label: 'Contact',
    lines: ['> xhyhwxx202509@126.com', '> 15508858539', '> Ready to secure the future.'],
  },
];

export default function TerminalHero() {
  const [activeCommand, setActiveCommand] = useState<string | null>(null);
  const [displayedLines, setDisplayedLines] = useState<string[]>(['> 武筱筱']);
  const [isTyping, setIsTyping] = useState(false);
  const displayRef = useRef<HTMLDivElement>(null);
  const paletteRef = useRef<HTMLDivElement>(null);

  // Entrance animation
  useEffect(() => {
    const palette = paletteRef.current;
    const display = displayRef.current;
    if (!palette || !display) return;

    gsap.fromTo(
      palette,
      { x: -50, opacity: 0 },
      { x: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.2 }
    );
    gsap.fromTo(
      display,
      { x: 50, opacity: 0 },
      { x: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.3 }
    );
  }, []);

  const runTypewriter = useCallback((lines: string[]) => {
    setIsTyping(true);
    setDisplayedLines([]);

    const allChars: { lineIndex: number; charIndex: number; char: string }[] = [];
    lines.forEach((line, li) => {
      line.split('').forEach((char, ci) => {
        allChars.push({ lineIndex: li, charIndex: ci, char });
      });
    });

    let currentLines: string[] = new Array(lines.length).fill('');
    let charIdx = 0;

    const typeNext = () => {
      if (charIdx >= allChars.length) {
        setIsTyping(false);
        return;
      }

      const { lineIndex, char } = allChars[charIdx];
      currentLines[lineIndex] += char;
      setDisplayedLines([...currentLines]);
      charIdx++;

      const delay = Math.random() * 30 + 15;
      setTimeout(typeNext, delay);
    };

    typeNext();
  }, []);

  const handleCommandClick = useCallback(
    (cmd: Command) => {
      if (isTyping) return;
      setActiveCommand(cmd.id);
      runTypewriter(cmd.lines);
    },
    [isTyping, runTypewriter]
  );

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-cyber-black"
    >
      {/* Background grid pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none select-none">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `
              repeating-linear-gradient(
                0deg,
                transparent,
                transparent 19px,
                rgba(56, 224, 123, 0.3) 20px
              ),
              repeating-linear-gradient(
                90deg,
                transparent,
                transparent 19px,
                rgba(56, 224, 123, 0.3) 20px
              )
            `,
            backgroundSize: '20px 20px',
          }}
        />
      </div>

      {/* Floating binary characters */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-[0.04]">
        {Array.from({ length: 20 }).map((_, i) => (
          <span
            key={i}
            className="absolute font-mono text-cyber-green text-sm"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${8 + Math.random() * 12}s linear infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          >
            {Math.random() > 0.5 ? '1' : '0'}
          </span>
        ))}
      </div>

      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-4 md:px-12 py-20 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-12 lg:gap-20">
        {/* Command Palette */}
        <div
          ref={paletteRef}
          className="w-full lg:w-[420px] bg-cyber-surface border border-cyber-border rounded-sm p-5 opacity-0"
        >
          {/* Status bar */}
          <div className="flex items-center gap-2 mb-4 pb-3 border-b border-cyber-border">
            <Terminal className="w-3.5 h-3.5 text-cyber-green" />
            <span className="font-mono text-xs text-cyber-gray tracking-wide">
              root@xiaoxiao:~/portfolio
            </span>
          </div>

          {/* Command buttons */}
          <div className="space-y-2">
            {COMMANDS.map((cmd) => (
              <button
                key={cmd.id}
                onClick={() => handleCommandClick(cmd)}
                disabled={isTyping}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-sm border transition-all duration-200 font-mono text-sm
                  ${
                    activeCommand === cmd.id
                      ? 'border-cyber-amber bg-cyber-amber/10 text-cyber-amber'
                      : 'border-cyber-border text-cyber-gray hover:border-cyber-green hover:text-cyber-green hover:bg-cyber-green/5'
                  }
                  ${isTyping ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                `}
              >
                <span className="text-xs opacity-60">[{cmd.id === 'research' ? '/' : cmd.id === 'experience' ? '+' : '?'}]</span>
                {cmd.icon}
                <span>{cmd.label}</span>
              </button>
            ))}
          </div>

          {/* Decorative terminal lines */}
          <div className="mt-4 pt-3 border-t border-cyber-border space-y-1">
            <div className="font-mono text-[10px] text-cyber-darkGray">
              {'>'} system.status: <span className="text-cyber-green">online</span>
            </div>
            <div className="font-mono text-[10px] text-cyber-darkGray">
              {'>'} security.level: <span className="text-cyber-amber">high</span>
            </div>
          </div>
        </div>

        {/* Main Display Area */}
        <div
          ref={displayRef}
          className="flex-1 min-w-0 opacity-0"
        >
          <div className="space-y-1">
            {displayedLines.map((line, i) => (
              <div
                key={`${i}-${line}`}
                className="font-mono text-lg md:text-2xl lg:text-3xl text-cyber-white leading-relaxed tracking-tight"
              >
                {line}
                {i === displayedLines.length - 1 && isTyping && (
                  <span className="inline-block w-[2px] h-[1em] bg-cyber-amber ml-1 animate-cursor-blink align-middle" />
                )}
                {i === displayedLines.length - 1 && !isTyping && (
                  <span className="inline-block w-[2px] h-[1em] bg-cyber-amber ml-1 animate-cursor-blink align-middle" />
                )}
              </div>
            ))}
          </div>

          {/* Subtitle */}
          <div className="mt-8 flex items-center gap-4">
            <div className="h-px flex-1 bg-gradient-to-r from-cyber-border to-transparent" />
            <span className="font-mono text-xs text-cyber-darkGray tracking-widest uppercase">
              Cybersecurity Researcher · KU Leuven · UM
            </span>
            <div className="h-px flex-1 bg-gradient-to-l from-cyber-border to-transparent" />
          </div>
        </div>
      </div>

      {/* Bottom social links */}
      <div className="absolute bottom-8 right-8 md:right-12 flex items-center gap-3 z-10">
        <a
          href="mailto:xhyhwxx202509@126.com"
          className="w-10 h-10 flex items-center justify-center border border-cyber-border rounded-sm text-cyber-gray hover:border-cyber-amber hover:text-cyber-amber transition-colors duration-200"
          aria-label="Email"
        >
          <Mail className="w-4 h-4" />
        </a>
        <a
          href="#"
          className="w-10 h-10 flex items-center justify-center border border-cyber-border rounded-sm text-cyber-gray hover:border-cyber-amber hover:text-cyber-amber transition-colors duration-200"
          aria-label="LinkedIn"
        >
          <Linkedin className="w-4 h-4" />
        </a>
        <a
          href="#"
          className="w-10 h-10 flex items-center justify-center border border-cyber-border rounded-sm text-cyber-gray hover:border-cyber-amber hover:text-cyber-amber transition-colors duration-200"
          aria-label="GitHub"
        >
          <Github className="w-4 h-4" />
        </a>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
        <span className="font-mono text-[10px] text-cyber-darkGray tracking-widest uppercase">
          Scroll
        </span>
        <div className="w-px h-8 bg-gradient-to-b from-cyber-border to-transparent" />
      </div>
    </section>
  );
}
