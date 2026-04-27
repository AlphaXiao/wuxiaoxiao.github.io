import { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';

interface LoadingScreenProps {
  onComplete: () => void;
}

const C = {
  prompt: '#16a34a',
  cmd: '#374151',
  outGray: '#6b7280',
  outBlue: '#2563eb',
  outDark: '#1f2937',
  outAmber: '#d97706',
  progress: '#16a34a',
  bg: '#f5f5f5',
  window: '#ffffff',
  titleBar: '#f3f4f6',
  border: '#e5e7eb',
};

const COMMANDS = [
  { type: 'prompt' as const, text: 'whoami' },
  { type: 'output' as const, text: 'Xiaoxiao Wu', color: C.outDark },
  { type: 'blank' as const },
  { type: 'prompt' as const, text: 'cat about.md' },
  { type: 'output' as const, text: 'Cybersecurity Researcher', color: C.outGray },
  { type: 'output' as const, text: 'M.Sc. Computer Science, KU Leuven', color: C.outBlue },
  { type: 'output' as const, text: 'Huawei ICT 2023-2024 World #1', color: C.outAmber },
  { type: 'output' as const, text: 'ICASSP (IEEE, CCF-B) First Author', color: C.outBlue },
  { type: 'blank' as const },
  { type: 'prompt' as const, text: 'echo "Ready to explore?"' },
  { type: 'output' as const, text: 'Ready to explore?', color: C.outAmber },
  { type: 'blank' as const },
  { type: 'prompt' as const, text: 'open portfolio.app' },
];

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);
  const linesRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLSpanElement>(null);
  const progressWrapRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const progressTextRef = useRef<HTMLSpanElement>(null);
  const enterHintRef = useRef<HTMLDivElement>(null);

  const [lines, setLines] = useState<{ text: string; color: string; type: string }[]>([]);
  const [input, setInput] = useState('');
  const [phase, setPhase] = useState<'typing' | 'waiting' | 'launching' | 'done'>('typing');
  const cmdIdx = useRef(0);
  const charIdx = useRef(0);
  const [pct, setPct] = useState(0);

  /* ── typing engine ── */
  const typeNext = useCallback(() => {
    const cmds = COMMANDS;
    if (cmdIdx.current >= cmds.length) {
      setPhase('waiting');
      gsap.fromTo(enterHintRef.current, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5 });
      return;
    }
    const cmd = cmds[cmdIdx.current];
    if (cmd.type === 'blank') {
      setLines(p => [...p, { text: '', color: '', type: 'blank' }]);
      cmdIdx.current++;
      setTimeout(typeNext, 150);
      return;
    }
    if (cmd.type === 'output') {
      setLines(p => [...p, { text: cmd.text, color: cmd.color || C.outGray, type: 'output' }]);
      cmdIdx.current++;
      charIdx.current = 0;
      setInput('');
      setTimeout(typeNext, 100 + Math.random() * 100);
      return;
    }
    if (cmd.type === 'prompt') {
      const ft = cmd.text;
      if (charIdx.current < ft.length) {
        setInput(ft.slice(0, charIdx.current + 1));
        charIdx.current++;
        setTimeout(typeNext, 35 + Math.random() * 45);
      } else {
        setLines(p => [...p, { text: ft, color: C.cmd, type: 'prompt' }]);
        setInput('');
        charIdx.current = 0;
        cmdIdx.current++;
        setTimeout(typeNext, 250 + Math.random() * 150);
      }
    }
  }, []);

  /* ── init ── */
  useEffect(() => {
    gsap.fromTo(terminalRef.current, { opacity: 0, scale: 0.95, y: 20 },
      { opacity: 1, scale: 1, y: 0, duration: 0.8, ease: 'power2.out', delay: 0.3 });
    setTimeout(typeNext, 800);
  }, [typeNext]);

  /* ── cursor blink ── */
  useEffect(() => {
    if (!cursorRef.current || phase === 'launching' || phase === 'done') return;
    const b = gsap.to(cursorRef.current, { opacity: 0, duration: 0.5, repeat: -1, yoyo: true, ease: 'steps(1)' });
    return () => { b.kill(); };
  }, [phase]);

  /* ── Enter key ── */
  useEffect(() => {
    if (phase !== 'waiting') return;
    const h = (e: KeyboardEvent) => { if (e.key === 'Enter') launch(); };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [phase]);

  /* ── auto scroll ── */
  useEffect(() => {
    if (linesRef.current) linesRef.current.scrollTop = linesRef.current.scrollHeight;
  }, [lines, input]);

  /* ── launching sequence ── */
  const launch = () => {
    if (phase !== 'waiting') return;
    setPhase('launching');

    // Hide hint
    gsap.to(enterHintRef.current, { opacity: 0, duration: 0.3 });

    // Show progress container immediately with GSAP
    gsap.fromTo(progressWrapRef.current,
      { opacity: 0, y: 8 },
      { opacity: 1, y: 0, duration: 0.3, onComplete: () => {
        // Animate bar width
        const obj = { v: 0 };
        gsap.to(obj, {
          v: 100,
          duration: 2,
          ease: 'power2.inOut',
          onUpdate: () => {
            const val = Math.round(obj.v);
            setPct(val);
            if (progressBarRef.current) progressBarRef.current.style.width = val + '%';
          },
          onComplete: () => {
            // Hold briefly then fade out
            gsap.to({}, { duration: 0.4 });
            gsap.to(terminalRef.current, { scale: 0.92, opacity: 0, duration: 0.6, ease: 'power2.in' });
            gsap.to(containerRef.current, {
              opacity: 0, duration: 0.4, delay: 0.5,
              onComplete: () => { setPhase('done'); onComplete(); }
            });
          }
        });
      }}
    );
  };

  if (phase === 'done') return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
      style={{ backgroundColor: C.bg }}
      onClick={() => { if (phase === 'waiting') launch(); }}
    >
      {/* Terminal */}
      <div ref={terminalRef} className="w-[90vw] max-w-[680px] rounded-xl overflow-hidden opacity-0 border"
        style={{ backgroundColor: C.window, borderColor: C.border, boxShadow: '0 24px 80px rgba(0,0,0,0.08), 0 0 0 1px rgba(0,0,0,0.04)' }}>
        {/* Title bar */}
        <div className="flex items-center px-4 py-3 border-b relative" style={{ backgroundColor: C.titleBar, borderColor: C.border }}>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
            <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
            <span className="w-3 h-3 rounded-full bg-[#28c840]" />
          </div>
          <span className="absolute left-1/2 -translate-x-1/2 font-mono text-[11px] select-none" style={{ color: '#9ca3af' }}>
            xiaoxiao@ku-leuven ~ zsh
          </span>
        </div>

        {/* Body */}
        <div ref={linesRef} className="p-5 md:p-6 font-mono text-[13px] md:text-[14px] leading-relaxed min-h-[280px] max-h-[420px] overflow-y-auto"
          style={{ scrollbarWidth: 'none', color: '#374151' }}>

          {/* Rendered lines */}
          {lines.map((l, i) => {
            if (l.type === 'blank') return <div key={i} className="h-4" />;
            if (l.type === 'prompt') return (
              <div key={i} className="flex items-center gap-2">
                <span style={{ color: C.prompt }}>$</span>
                <span style={{ color: C.cmd }}>{l.text}</span>
              </div>
            );
            return (
              <div key={i} className="flex items-start gap-2">
                <span style={{ color: C.outGray }} className="flex-shrink-0">{'>'}</span>
                <span style={{ color: l.color }}>{l.text}</span>
              </div>
            );
          })}

          {/* Typing */}
          {input && (
            <div className="flex items-center gap-2">
              <span style={{ color: C.prompt }}>$</span>
              <span style={{ color: C.cmd }}>{input}</span>
              <span ref={cursorRef} className="inline-block w-[8px] h-[17px]" style={{ backgroundColor: '#374151' }} />
            </div>
          )}

          {/* Waiting cursor */}
          {phase === 'waiting' && !input && (
            <div className="flex items-center">
              <span ref={cursorRef} className="inline-block w-[8px] h-[17px]" style={{ backgroundColor: '#374151' }} />
            </div>
          )}

          {/* ── PROGRESS BAR (always rendered, controlled by GSAP opacity) ── */}
          <div ref={progressWrapRef} className="mt-5" style={{ opacity: 0 }}>
            <div className="flex items-center gap-2 mb-2">
              <span style={{ color: C.outGray }}>{'>'}</span>
              <span style={{ color: C.progress }} className="text-[12px]">Launching ...</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex-1 h-[8px] rounded-full overflow-hidden" style={{ backgroundColor: '#e5e7eb' }}>
                <div ref={progressBarRef} className="h-full rounded-full transition-none"
                  style={{ width: '0%', background: 'linear-gradient(90deg, #16a34a, #4ade80)' }} />
              </div>
              <span ref={progressTextRef} className="font-mono text-[11px] flex-shrink-0 w-8 text-right" style={{ color: C.progress }}>
                {pct}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Press Enter Hint */}
      <div ref={enterHintRef} className="mt-8 flex flex-col items-center gap-2 opacity-0">
        <span className="font-mono text-[10px] tracking-[0.3em] uppercase" style={{ color: '#9ca3af' }}>
          Press Enter to Launch
        </span>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="animate-bounce" style={{ color: '#9ca3af' }}>
          <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
}
