import { useScrollReveal } from '../hooks/useScrollReveal';
import { BookOpen, Bug, ExternalLink } from 'lucide-react';

export default function ResearchProjects() {
  const ref = useScrollReveal<HTMLElement>({
    y: 100,
    duration: 1,
    ease: 'power2.out',
    childSelector: '.research-card',
  });

  return (
    <section
      ref={ref}
      id="research"
      className="relative w-full py-[80px] md:py-[120px] bg-cyber-black"
    >
      <div className="max-w-[1200px] mx-auto px-4 md:px-12">
        {/* Section title */}
        <div className="text-center mb-16 md:mb-20">
          <span className="font-mono text-sm text-cyber-amber tracking-wider uppercase">
            {'>'} RESEARCH & PROJECTS
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-cyber-white mt-3">
            研究与项目
          </h2>
        </div>

        {/* Two column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Research */}
          <div className="research-card bg-cyber-surface border border-cyber-border rounded-sm p-6 md:p-8 hover:border-cyber-amber/40 transition-colors duration-300">
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="w-4 h-4 text-cyber-amber" />
              <span className="font-mono text-xs text-cyber-amber tracking-wider uppercase">
                PUBLICATION
              </span>
            </div>

            <h3 className="font-mono text-sm md:text-base text-cyber-white font-semibold leading-relaxed mb-3">
              ThreatSage: A Modular Benchmark for LLM-Orchestrated Blue Team Defense Operations
            </h3>

            <div className="flex flex-wrap gap-2 mb-4">
              <span className="px-2 py-1 border border-cyber-green/30 rounded-sm font-mono text-[10px] text-cyber-green">
                ICASSP (IEEE)
              </span>
              <span className="px-2 py-1 border border-cyber-green/30 rounded-sm font-mono text-[10px] text-cyber-green">
                CCF-B 推荐
              </span>
              <span className="px-2 py-1 border border-cyber-amber/30 rounded-sm font-mono text-[10px] text-cyber-amber">
                第一作者
              </span>
            </div>

            <p className="text-sm text-cyber-gray leading-relaxed mb-4">
              提出 ThreatSage 大规模基准测试集，整合来自 MITRE ATT&CK、NVD 等 23 个网络情报源的 450,000+ 条标记实例。设计包含 TagScope、LogicMap 等认知执行器的模块化执行框架，完成大语言模型代理的广泛评估，显著增强自动化网络取证能力。
            </p>

            <div className="pt-3 border-t border-cyber-border">
              <span className="font-mono text-[10px] text-cyber-darkGray">
                2025.04 — 2026.01
              </span>
            </div>
          </div>

          {/* Second research */}
          <div className="research-card bg-cyber-surface border border-cyber-border rounded-sm p-6 md:p-8 hover:border-cyber-amber/40 transition-colors duration-300">
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="w-4 h-4 text-cyber-amber" />
              <span className="font-mono text-xs text-cyber-amber tracking-wider uppercase">
                PUBLICATION
              </span>
            </div>

            <h3 className="font-mono text-sm md:text-base text-cyber-white font-semibold leading-relaxed mb-3">
              Optimization of Link Failure Detection Models Integrating Link Importance Assessment and Community Division
            </h3>

            <div className="flex flex-wrap gap-2 mb-4">
              <span className="px-2 py-1 border border-cyber-green/30 rounded-sm font-mono text-[10px] text-cyber-green">
                BEMIC 2024
              </span>
              <span className="px-2 py-1 border border-cyber-green/30 rounded-sm font-mono text-[10px] text-cyber-green">
                EI · CPCI · CNKI
              </span>
              <span className="px-2 py-1 border border-cyber-amber/30 rounded-sm font-mono text-[10px] text-cyber-amber">
                共同一作
              </span>
            </div>

            <p className="text-sm text-cyber-gray leading-relaxed mb-4">
              分析并对比多种链路故障检测模型的效能，通过融合链路重要性评估与社区划分算法，实现故障检测准确率的显著提升与响应时间的大幅缩短。系统研究了不同网络配置对检测性能的影响。
            </p>

            <div className="pt-3 border-t border-cyber-border">
              <span className="font-mono text-[10px] text-cyber-darkGray">
                2024.09 — 2025.03
              </span>
            </div>
          </div>

          {/* SRC & Practice */}
          <div className="research-card bg-cyber-surface border border-cyber-border rounded-sm p-6 md:p-8 hover:border-cyber-green/40 transition-colors duration-300">
            <div className="flex items-center gap-2 mb-4">
              <Bug className="w-4 h-4 text-cyber-green" />
              <span className="font-mono text-xs text-cyber-green tracking-wider uppercase">
                PRACTICE
              </span>
            </div>

            <h3 className="font-display text-lg font-bold text-cyber-white mb-3">
              网络安全攻防实战训练
            </h3>

            <div className="space-y-3 text-sm text-cyber-gray leading-relaxed">
              <p>
                <span className="text-cyber-amber font-mono text-xs">[SQLi-Labs]</span>{' '}
                完成全部 29 关实战训练，精通手工 SQL 注入漏洞挖掘与利用。
              </p>
              <p>
                <span className="text-cyber-amber font-mono text-xs">[DVWA]</span>{' '}
                完成 Low、Medium 难度全关卡，掌握 SQL 注入、XSS、文件上传、RCE 等常见漏洞。
              </p>
              <p>
                <span className="text-cyber-amber font-mono text-xs">[SRC]</span>{' '}
                向 CNVD 提交新华三 Magic R230 无线路由器 RCE 漏洞，编号 CNVD-2022-73058。
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-cyber-border flex items-center justify-between">
              <span className="font-mono text-[10px] text-cyber-darkGray">
                2022.04 — 至今
              </span>
              <a
                href="#"
                className="flex items-center gap-1 text-cyber-green hover:text-cyber-amber transition-colors duration-200"
              >
                <ExternalLink className="w-3 h-3" />
                <span className="font-mono text-[10px]">Details</span>
              </a>
            </div>
          </div>

          {/* Certifications highlight */}
          <div className="research-card bg-cyber-surface border border-cyber-border rounded-sm p-6 md:p-8 hover:border-cyber-green/40 transition-colors duration-300">
            <div className="flex items-center gap-2 mb-4">
              <Shield className="w-4 h-4 text-cyber-green" />
              <span className="font-mono text-xs text-cyber-green tracking-wider uppercase">
                CERTIFICATIONS
              </span>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-1 h-full min-h-[40px] bg-cyber-amber/30 rounded-full" />
                <div>
                  <h4 className="font-display text-base font-bold text-cyber-white">
                    HCIP-Datacom
                  </h4>
                  <p className="font-mono text-xs text-cyber-gray mt-1">
                    华为认证 ICT 高级工程师 · 数通方向
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-1 h-full min-h-[40px] bg-cyber-green/30 rounded-full" />
                <div>
                  <h4 className="font-display text-base font-bold text-cyber-white">
                    CCNP Route & Switch
                  </h4>
                  <p className="font-mono text-xs text-cyber-gray mt-1">
                    思科认证高级工程师 · 路由交换方向
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-1 h-full min-h-[40px] bg-cyber-amber/30 rounded-full" />
                <div>
                  <h4 className="font-display text-base font-bold text-cyber-white">
                    IELTS 7.5
                  </h4>
                  <p className="font-mono text-xs text-cyber-gray mt-1">
                    听力 8.5 · 写作 7 · 口语 7.5 · 阅读 7.5
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Import Shield for the certifications section
import { Shield } from 'lucide-react';
