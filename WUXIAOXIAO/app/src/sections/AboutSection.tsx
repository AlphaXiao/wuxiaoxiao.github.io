import { useScrollReveal } from '../hooks/useScrollReveal';

export default function AboutSection() {
  const ref = useScrollReveal<HTMLElement>({ y: 60, duration: 1 });

  return (
    <section
      ref={ref}
      id="about"
      className="relative w-full py-[120px] md:py-[120px] bg-cyber-black"
    >
      <div className="max-w-[1200px] mx-auto px-4 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Photo */}
          <div className="lg:col-span-5">
            <div className="relative">
              <div className="absolute -inset-1 border border-cyber-amber/30 rounded-sm" />
              <img
                src="/profile.jpg"
                alt="武筱筱"
                className="relative w-full aspect-[3/4] object-cover rounded-sm grayscale-[20%] contrast-110"
              />
              {/* Photo overlay stats */}
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-cyber-black/90 to-transparent">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-cyber-green animate-pulse" />
                  <span className="font-mono text-xs text-cyber-gray">
                    在线 · 安全研究员
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="space-y-6">
              <div className="font-mono text-sm text-cyber-amber tracking-wider uppercase">
                {'>'} EXECUTIVE SUMMARY
              </div>

              <h2 className="font-display text-3xl md:text-4xl font-bold text-cyber-white leading-tight">
                网络安全研究者，
                <br />
                <span className="text-cyber-green">数字疆域的守护者</span>
              </h2>

              <div className="space-y-4 text-cyber-gray leading-relaxed text-[15px] md:text-base">
                <p>
                  我是武筱筱，一名专注于网络安全与计算机科学的研究生。目前在比利时鲁汶大学（KU Leuven，QS前100）攻读计算机科学工程硕士学位，本科毕业于马来亚大学（University of Malaya，QS前100）计算机系统与网络专业，GPA 3.64/4.0，连续三年入选院长荣誉榜（Dean&apos;s List）。
                </p>
                <p>
                  我的职业足迹横跨应急响应、漏洞管理、全栈开发及前沿安全研究。曾在全球领先的征信集团益博睿（Experian）担任应急响应实习生，负责企业资产的周期性漏洞扫描与风险分析；也在马来西亚头部科技企业 Fusionex Group 参与保密电商平台的全栈开发。
                </p>
                <p>
                  在竞赛领域，我获得华为 ICT 大赛 2023-2024 世界赛 Network Track 第一名、亚洲区域赛第一名及马来西亚国家赛第一名，并拥有华为 HCIP 与思科 CCNP 双厂商高级认证。学术方面，我以第一作者身份在 IEEE ICASSP（CCF-B）会议上发表论文，提出 ThreatSage 基准测试框架，探索大语言模型在自动化网络取证中的应用。
                </p>
              </div>

              {/* Quick stats */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-cyber-border">
                <div>
                  <div className="font-display text-2xl font-bold text-cyber-white">3.64</div>
                  <div className="font-mono text-[10px] text-cyber-darkGray mt-1">GPA / 4.0</div>
                </div>
                <div>
                  <div className="font-display text-2xl font-bold text-cyber-white">2</div>
                  <div className="font-mono text-[10px] text-cyber-darkGray mt-1">国际论文发表</div>
                </div>
                <div>
                  <div className="font-display text-2xl font-bold text-cyber-white">#1</div>
                  <div className="font-mono text-[10px] text-cyber-darkGray mt-1">华为 ICT 全球</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
