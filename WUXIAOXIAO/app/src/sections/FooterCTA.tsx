import { useScrollReveal } from '../hooks/useScrollReveal';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function FooterCTA() {
  const ref = useScrollReveal<HTMLElement>({ y: 40, duration: 0.8 });

  return (
    <footer
      ref={ref}
      id="contact"
      className="relative w-full py-[80px] md:py-[120px] bg-black border-t border-cyber-border"
    >
      <div className="max-w-[1200px] mx-auto px-4 md:px-12">
        {/* Main CTA text */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-mono text-2xl md:text-4xl lg:text-5xl font-bold text-cyber-white tracking-tight">
            READY TO SECURE
            <br />
            <span className="text-cyber-green">THE FUTURE.</span>
          </h2>
        </div>

        {/* Contact info */}
        <div className="max-w-xl mx-auto space-y-4 mb-12">
          <a
            href="mailto:xhyhwxx202509@126.com"
            className="flex items-center gap-4 p-4 border border-cyber-border rounded-sm hover:border-cyber-amber hover:bg-cyber-amber/5 transition-all duration-200 group"
          >
            <Mail className="w-5 h-5 text-cyber-gray group-hover:text-cyber-amber transition-colors" />
            <div>
              <div className="font-mono text-xs text-cyber-darkGray mb-0.5">Email</div>
              <div className="font-mono text-sm text-cyber-white group-hover:text-cyber-amber transition-colors">
                xhyhwxx202509@126.com
              </div>
            </div>
          </a>

          <div className="flex items-center gap-4 p-4 border border-cyber-border rounded-sm">
            <Phone className="w-5 h-5 text-cyber-gray" />
            <div>
              <div className="font-mono text-xs text-cyber-darkGray mb-0.5">Phone</div>
              <div className="font-mono text-sm text-cyber-white">
                15508858539
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 border border-cyber-border rounded-sm">
            <MapPin className="w-5 h-5 text-cyber-gray" />
            <div>
              <div className="font-mono text-xs text-cyber-darkGray mb-0.5">Location</div>
              <div className="font-mono text-sm text-cyber-white">
                吉隆坡 / 比利时
              </div>
            </div>
          </div>
        </div>

        {/* Terminal-style command */}
        <div className="max-w-xl mx-auto">
          <div className="bg-cyber-surface border border-cyber-border rounded-sm p-4 font-mono text-sm">
            <div className="flex items-center gap-2 text-cyber-darkGray mb-2">
              <span>root@visitor:~$</span>
              <span className="text-cyber-green">echo</span>
              <span className="text-cyber-amber">&quot;Let&apos;s connect&quot;</span>
            </div>
            <div className="text-cyber-white pl-4">
              Let&apos;s connect
            </div>
            <div className="flex items-center gap-2 text-cyber-darkGray mt-2">
              <span>root@visitor:~$</span>
              <span className="inline-block w-[2px] h-[1em] bg-cyber-amber animate-cursor-blink" />
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-6 border-t border-cyber-border flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="font-mono text-xs text-cyber-darkGray">
            {'>'} 武筱筱 · 网络安全研究员 · 2025
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-cyber-green animate-pulse" />
            <span className="font-mono text-xs text-cyber-green">system online</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
