import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import MacWindow from '../components/MacWindow';
import { useLanguage } from '../context/LanguageContext';
import {
  GraduationCap, Code2, BookOpen, Bug, Trophy, Shield,
  Wrench, FileText, MapPin, Mail, Terminal, Globe
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

/* ── Data ── */
const EDU_EN = [
  { school: 'KU Leuven · Catholic University of Leuven', degree: 'M.Sc. in Computer Science, Engineering', period: '2025.09 — 2027.06', note: 'QS Top 100' },
  { school: 'University of Malaya', degree: 'B.Sc. in Computer Systems and Networks', period: '2021.09 — 2025.06', note: "GPA: 3.64/4.0 · Dean's List ×3" },
];
const EDU_ZH = [
  { school: '鲁汶大学 · 天主教鲁汶大学 (KU Leuven)', degree: '计算机科学 · 工程硕士', period: '2025.09 — 2027.06', note: 'QS 前 100' },
  { school: '马来亚大学 (University of Malaya)', degree: '计算机系统与网络 · 理学学士', period: '2021.09 — 2025.06', note: 'GPA: 3.64/4.0 · 连续三年院长荣誉榜' },
];

const EXP_EN = [
  { company: 'Experian', companyEn: 'Kuala Lumpur, Malaysia', role: 'Incident Response Intern · Vulnerability Management', period: 'Jul 2023 — Jan 2024', duties: ['Conducted periodic vulnerability scanning using Nessus and Nmap', 'Categorized and prioritized Web/system vulnerabilities', 'Assisted in vulnerability verification and risk analysis', 'Participated in log auditing and security alert investigation'] },
  { company: 'Fusionex Group', companyEn: 'Leading multinational tech company in Malaysia', role: 'Full Stack Developer Intern', period: 'Jul 2022 — Oct 2022', duties: ['Developed frontend modules using React.js and Vue.js', 'Implemented efficient CRUD with MongoDB and RESTful APIs', 'Wrote test cases and bug reports for quality assurance', 'Participated in pre-release security compliance checks'] },
];
const EXP_ZH = [
  { company: '益博睿征信（Experian）', companyEn: '马来西亚吉隆坡分部', role: '应急响应实习生 · 漏洞管理', period: '2023.07 — 2024.01', duties: ['使用 Nessus、Nmap 对企业资产进行周期性漏洞扫描', '按高危、中危、低危完成漏洞分级与优先级划分', '协助完成漏洞验证、风险分析与评估报告输出', '参与日志核查与安全告警排查'] },
  { company: 'Fusionex Group', companyEn: '马来西亚头部跨国科技企业', role: '全栈开发实习生', period: '2022.07 — 2022.10', duties: ['基于 React.js、Vue.js 完成前端模块设计与实现', '通过 MongoDB 与 RESTful 规范实现高效 CRUD', '编写标准化测试用例与 Bug 报告', '参与发布前安全合规检查，保障交付质量'] },
];

const TIMELINE_EN = [
  { date: '2026.05', title: 'ICASSP (IEEE) Publication', detail: 'ThreatSage · CCF-B · First Author', badge: 'paper', color: 'bg-green-100 text-green-700 border-green-200' },
  { date: '2024.09', title: 'BEMIC 2024 Publication', detail: 'Link Failure Detection · Co-First Author', badge: 'paper', color: 'bg-indigo-100 text-indigo-700 border-indigo-200' },
  { date: '2024.05', title: 'Huawei ICT Competition 2023-2024', detail: 'World Finals · 1st Place (Network Track)', badge: 'world', color: 'bg-amber-100 text-amber-700 border-amber-200' },
  { date: '2024.04', title: 'HCIP-Datacom', detail: 'Huawei Certified ICT Professional · Datacom', badge: 'cert', color: 'bg-blue-100 text-blue-700 border-blue-200' },
  { date: '2024.02', title: 'Huawei ICT Competition 2023-2024', detail: 'Asia Regional · 1st Place (Network Track)', badge: 'asia', color: 'bg-orange-100 text-orange-700 border-orange-200' },
  { date: '2023.12', title: 'Huawei ICT Competition 2023-2024', detail: 'Malaysia National · 1st Place (Network Track)', badge: 'local', color: 'bg-yellow-100 text-yellow-700 border-yellow-200' },
  { date: '2023.07', title: 'CCNP Route & Switch', detail: 'Cisco Certified Network Professional', badge: 'cert', color: 'bg-cyan-100 text-cyan-700 border-cyan-200' },
  { date: '2022.10', title: 'NISP Certificate', detail: 'National Information Security Professional · Level 1', badge: 'cert', color: 'bg-teal-100 text-teal-700 border-teal-200' },
  { date: '2022.04', title: 'Programming League National (PLN) Malaysia', detail: 'Finals · 5th Place (Codeforces Platform)', badge: 'comp', color: 'bg-slate-100 text-slate-700 border-slate-200' },
  { date: '2022.04', title: 'Kaggle Competition · Bronze Medal', detail: '112nd out of 2058 teams (Top 6%)', badge: 'kaggle', color: 'bg-sky-100 text-sky-700 border-sky-200' },
  { date: '2021.08', title: 'Kaggle Competition · Silver Medal', detail: '173rd out of 3633 teams (Top 5%)', badge: 'kaggle', color: 'bg-sky-100 text-sky-700 border-sky-200' },
];
const TIMELINE_ZH = [
  { date: '2026.05', title: 'ICASSP (IEEE) 论文发表', detail: 'ThreatSage · CCF-B · 第一作者', badge: 'paper', color: 'bg-green-100 text-green-700 border-green-200' },
  { date: '2024.09', title: 'BEMIC 2024 论文发表', detail: '链路故障检测 · 共同第一作者', badge: 'paper', color: 'bg-indigo-100 text-indigo-700 border-indigo-200' },
  { date: '2024.05', title: '华为 ICT 大赛 2023-2024', detail: '世界赛 · 第一名（网络赛道）', badge: 'world', color: 'bg-amber-100 text-amber-700 border-amber-200' },
  { date: '2024.04', title: 'HCIP-Datacom', detail: '华为认证 ICT 高级工程师 · 数通方向', badge: 'cert', color: 'bg-blue-100 text-blue-700 border-blue-200' },
  { date: '2024.02', title: '华为 ICT 大赛 2023-2024', detail: '亚洲区域赛 · 第一名（网络赛道）', badge: 'asia', color: 'bg-orange-100 text-orange-700 border-orange-200' },
  { date: '2023.12', title: '华为 ICT 大赛 2023-2024', detail: '马来西亚国家赛 · 第一名（网络赛道）', badge: 'local', color: 'bg-yellow-100 text-yellow-700 border-yellow-200' },
  { date: '2023.07', title: 'CCNP Route & Switch', detail: '思科认证高级工程师 · 路由交换方向', badge: 'cert', color: 'bg-cyan-100 text-cyan-700 border-cyan-200' },
  { date: '2022.10', title: 'NISP 一级证书', detail: '国家信息安全水平考试 · 一级', badge: 'cert', color: 'bg-teal-100 text-teal-700 border-teal-200' },
  { date: '2022.04', title: 'Programming League National (PLN) 马来西亚', detail: '总决赛 · 第五名（Codeforces 平台）', badge: 'comp', color: 'bg-slate-100 text-slate-700 border-slate-200' },
  { date: '2022.04', title: 'Kaggle 竞赛 · 铜牌', detail: '2058 支队伍中排名第 112（Top 6%）', badge: 'kaggle', color: 'bg-sky-100 text-sky-700 border-sky-200' },
  { date: '2021.08', title: 'Kaggle 竞赛 · 银牌', detail: '3633 支队伍中排名第 173（Top 5%）', badge: 'kaggle', color: 'bg-sky-100 text-sky-700 border-sky-200' },
];

const SKILL_GROUPS_EN = [
  { title: 'Programming & Scripting', skills: ['Python', 'Java', 'Shell/Bash', 'PowerShell', 'SQL'] },
  { title: 'Pentest & Security Tools', skills: ['Nmap', 'Burp Suite', 'Metasploit', 'Nessus', 'Wireshark', 'SQLMap'] },
  { title: 'Network & Infrastructure', skills: ['TCP/IP', 'OSPF', 'BGP', 'VLAN', 'ACL', 'NAT/VPN'] },
  { title: 'Enterprise Platforms', skills: ['Huawei VRP', 'Cisco IOS', 'Linux (Kali/CentOS)', 'Windows Server'] },
  { title: 'Security Frameworks', skills: ['OWASP Top 10', 'MITRE ATT&CK', 'NIST CSF', 'ISO 27001', 'PCI DSS'] },
  { title: 'Data Mining & ML', skills: ['Kaggle', 'Pandas', 'NumPy', 'Scikit-learn', 'Feature Engineering'] },
  { title: 'Analysis & Ops', skills: ['Vulnerability Assessment', 'Incident Response', 'Log Analysis', 'Forensics', 'Threat Intel'] },
];
const SKILL_GROUPS_ZH = [
  { title: '编程与脚本', skills: ['Python', 'Java', 'Shell/Bash', 'PowerShell', 'SQL'] },
  { title: '渗透测试工具', skills: ['Nmap', 'Burp Suite', 'Metasploit', 'Nessus', 'Wireshark', 'SQLMap'] },
  { title: '网络与基础设施', skills: ['TCP/IP', 'OSPF', 'BGP', 'VLAN', 'ACL', 'NAT/VPN'] },
  { title: '企业平台', skills: ['华为 VRP', '思科 IOS', 'Linux (Kali/CentOS)', 'Windows Server'] },
  { title: '安全框架', skills: ['OWASP Top 10', 'MITRE ATT&CK', 'NIST CSF', 'ISO 27001', 'PCI DSS'] },
  { title: '数据挖掘与机器学习', skills: ['Kaggle', 'Pandas', 'NumPy', 'Scikit-learn', '特征工程'] },
  { title: '分析与运维', skills: ['漏洞评估', '应急响应', '日志分析', '取证', '威胁情报'] },
];

export default function Detail() {
  const location = useLocation();
  const { lang } = useLanguage();
  const sectionsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [activeCard, setActiveCard] = useState<string | null>(null);
  const isEn = lang === 'en';

  const EDU = isEn ? EDU_EN : EDU_ZH;
  const EXP = isEn ? EXP_EN : EXP_ZH;
  const TIMELINE = isEn ? TIMELINE_EN : TIMELINE_ZH;
  const SKILL_GROUPS = isEn ? SKILL_GROUPS_EN : SKILL_GROUPS_ZH;

  const t = isEn ? {
    profile: 'Profile', about: 'About', education: 'Education',
    publications: 'Publications', experience: 'Work Experience', awards: 'Honors & Awards',
    skills: 'Skills', certifications: 'Certifications', projects: 'Projects',
    contact: 'Get in Touch', ready: 'Ready to secure the future?', contactDesc: 'Feel free to reach out for collaboration or opportunities.',
    email: 'Email', location: 'Belgium / China', copyright: 'Xiaoxiao Wu · Cybersecurity Researcher · 2025',
    pub1Bullets: [
      'Integrated 450,000+ labeled instances from 23 cyber intelligence sources (MITRE ATT&CK, NVD, etc.)',
      'Addressed multi-stage, interconnected defense workflow complexity modeling',
      'Designed modular execution framework with TagScope and LogicMap cognitive executors',
      'Evaluated LLM agents: function-guided orchestration vs CoT / ToT prompting',
      'Demonstrated significant enhancement in automated cyber forensics and defense reasoning',
    ],
    pub2Bullets: [
      'Integrated link importance assessment with community division algorithms',
      'Achieved significant improvement in detection accuracy and reduced response time',
      'Enhanced model capability across diverse network scenarios via parameter fine-tuning',
      'Revealed intrinsic relationship between network topology and fault detection efficiency',
    ],
    proj1Title: 'SRC Vulnerability Disclosure',
    proj1Date: 'Sep 2022',
    proj1Bullets: [
      'Conducted deep security testing on H3C Magic R230 wireless router',
      'Discovered and responsibly disclosed a Critical-rated RCE vulnerability',
      'Completed full vulnerability reproduction with working PoC exploit',
      'Submitted comprehensive risk assessment documentation following CNVD standards',
    ],
    proj2Title: 'Odyssey Hackfest · Technical Committee',
    proj2Date: 'Sep 2022 — Oct 2022',
    proj2Bullets: [
      'Led the development of the official website for Huawei\'s Hackathon competition',
      'Collaborated within the technical department of a student-led committee',
      'Implemented website functionalities to support competition requirements',
      'Worked with the Computer Science Faculty at University of Malaya',
    ],
    proj2Link: 'https://odyssey-hackfest.vercel.app/',
    proj3Title: 'Security Training & Practice',
    proj3Date: 'Sep 2022 — Present',
    proj3Intro: 'A comprehensive journey through cybersecurity attack and defense labs:',
    sqlLabsTitle: 'SQLi-Labs (29 Challenges)', sqlLabsBullets: ['Completed all levels including Less-1 to Less-29', 'Union-based injection for data extraction', 'Boolean-based blind injection for logical inference', 'Time-based blind injection using SLEEP() and BENCHMARK()', 'Error-based injection via ExtractValue() and UpdateXml()', 'Wide-byte injection for bypassing addslashes()', 'Double-query injection', 'Stacked query injection'],
    dvwaTitle: 'DVWA (Low & Medium)', dvwaBullets: ['Exploited SQL Injection (manual and automated via SQLMap)', 'Reflected XSS and Stored XSS (cookie stealing, session hijacking)', 'Command Execution via ping feature RCE', 'File Upload bypass (client-side, MIME-type, content inspection)', 'File Inclusion (LFI and RFI)', 'Brute Force attacks using Burp Suite Intruder'],
    uploadTitle: 'Upload-Labs (Pass 01-21)', uploadBullets: ['Bypassed front-end JavaScript validation (Pass 01)', 'Bypassed MIME-type verification (Pass 02)', 'Bypassed file extension blacklists (Pass 03-06)', '.htaccess upload exploiting Apache parsing vulnerability (Pass 07)', 'Case-insensitive bypass (Pass 08)', 'Windows ADS stream (Pass 09)', 'Double extension bypass (Pass 10)', '%00 truncation (Pass 11-12)', 'GIF89a header spoofing for content detection (Pass 13-16)', 'Race conditions (Pass 17-18)'],
    xssTitle: 'XSS-Labs (Level 1-20)', xssBullets: ['Reflected XSS via URL parameter injection with encoding bypass', 'Stored XSS via persistent payload in comment/message systems', 'DOM-based XSS via manipulating location.hash and document.write', 'Filter evasion: case variation, event handlers, SVG/MathML vectors'],
    cert1: 'HCIP-Datacom · Huawei Certified ICT Professional',
    cert2: 'CCNP Route & Switch · Cisco Certified Network Professional',
    cert3: 'IELTS 7.5 · Listening 8.5 · Writing 7 · Speaking 7.5 · Reading 7.5',
    cert4: 'CNVD-2022-73058 · H3C Magic R230 RCE Vulnerability',
  } : {
    profile: '个人资料', about: '简介', education: '教育经历',
    publications: '论文发表', experience: '工作经历', awards: '荣誉与奖项',
    skills: '技能矩阵', certifications: '专业认证', projects: '项目经历',
    contact: '取得联系', ready: '准备好一起守护数字未来了吗？', contactDesc: '欢迎随时联系，探讨合作或职业机会。',
    email: '邮件', location: '比利时 / 中国', copyright: '武筱筱 · 网络安全研究员 · 2025',
    pub1Bullets: [
      '整合来自 23 个网络情报源（MITRE ATT&CK、NVD 等）的 45万+ 标记实例',
      '解决多阶段互联防御工作流的复杂性建模难题',
      '设计包含 TagScope 和 LogicMap 认知执行器的模块化执行框架',
      '对 LLM 代理广泛评估：功能引导编排 vs CoT / ToT 提示工程',
      '自动化网络取证能力和多步防御推理能力得到显著增强',
    ],
    pub2Bullets: [
      '融合链路重要性评估与社区划分算法',
      '故障检测准确率显著提升，响应时间大幅缩短',
      '微调参数增强模型在多样化网络场景下的检测能力',
      '深入揭示网络拓扑结构与故障检测效率的内在关联',
    ],
    proj1Title: 'SRC 漏洞披露',
    proj1Date: '2022.09',
    proj1Bullets: [
      '对新华三（H3C）Magic R230 无线路由器进行深度安全测试',
      '发现并负责任地披露了一个严重级别的远程命令执行（RCE）漏洞',
      '完成完整的漏洞复现流程，开发了可用的概念验证（PoC）利用代码',
      '按照 CNVD 标准提交了全面的风险评估文档',
    ],
    proj2Title: 'Odyssey Hackfest · 技术部委员会',
    proj2Date: '2022.09 — 2022.10',
    proj2Bullets: [
      '主导开发华为黑客松竞赛官方网站',
      '作为马来亚大学计算机科学系学生委员会技术部成员参与协作',
      '负责网站功能编码与实现，支持竞赛各项需求',
      '与计算机科学系 faculty 紧密配合推进项目',
    ],
    proj2Link: 'https://odyssey-hackfest.vercel.app/',
    proj3Title: '安全训练与实战',
    proj3Date: '2022.09 — 至今',
    proj3Intro: '系统性的网络安全攻防实战训练：',
    sqlLabsTitle: 'SQLi-Labs（29 关实战）', sqlLabsBullets: ['完成全部关卡（Less-1 至 Less-29）', '联合查询注入（UNION SELECT）实现数据提取', '布尔盲注通过逻辑判断逐字符爆破', '时间盲注利用 SLEEP() 和 BENCHMARK() 函数', '报错注入通过 ExtractValue() 和 UpdateXml() 回显数据', '宽字节注入绕过 addslashes() 转义', '双查询注入', '堆叠查询注入实现多条 SQL 语句执行'],
    dvwaTitle: 'DVWA（Low & Medium 难度）', dvwaBullets: ['SQL 注入（手工注入及 SQLMap 自动化）', '反射型 XSS 和存储型 XSS（Cookie 窃取、会话劫持）', '命令执行（ping 功能 RCE）', '文件上传（绕过前端验证、MIME 检查、文件内容检测）', '文件包含（LFI 和 RFI）', 'Burp Suite Intruder 弱口令爆破'],
    uploadTitle: 'Upload-Labs（Pass 01-21）', uploadBullets: ['前端 JavaScript 验证绕过（Pass 01）', 'MIME 类型验证绕过（Pass 02）', '文件后缀黑名单绕过（Pass 03-06）', '.htaccess 上传利用 Apache 解析漏洞（Pass 07）', '大小写绕过（Pass 08）', 'Windows ADS 流特性（Pass 09）', '双写后缀绕过（Pass 10）', '%00 截断（Pass 11-12）', 'GIF89a 头伪造绕过文件内容检测（Pass 13-16）', '条件竞争（Pass 17-18）'],
    xssTitle: 'XSS-Labs（Level 1-20）', xssBullets: ['反射型 XSS 通过 URL 参数注入配合编码绕过', '存储型 XSS 在评论/留言系统中植入持久化载荷', 'DOM 型 XSS 通过操纵 location.hash 和 document.write', '过滤绕过：大小写变化、事件处理器、SVG/MathML 向量'],
    cert1: 'HCIP-Datacom · 华为认证 ICT 高级工程师（数通方向）',
    cert2: 'CCNP Route & Switch · 思科认证高级工程师（路由交换方向）',
    cert3: '雅思 7.5 · 听力 8.5 · 写作 7 · 口语 7.5 · 阅读 7.5',
    cert4: 'CNVD-2022-73058 · 新华三 Magic R230 路由器 RCE 漏洞',
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    const sections = sectionsRef.current.filter(Boolean);
    sections.forEach((section) => {
      gsap.fromTo(section, { y: 60, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.8, ease: 'power2.out',
        scrollTrigger: { trigger: section!, start: 'top 88%', toggleActions: 'play none none none' },
      });
    });
    const hash = location.hash;
    if (hash) {
      // Wait for window entrance animation (0.8s) + buffer
      setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY - 80;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }, 900);
    }
    return () => { ScrollTrigger.getAll().forEach((st) => st.kill()); };
  }, []);

  const setRef = (index: number) => (el: HTMLDivElement | null) => { sectionsRef.current[index] = el; };

  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById('contact');
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#f5efe6] pt-20 pb-24">
      <div className="max-w-[960px] mx-auto px-4 md:px-6 space-y-8">

        {/* PROFILE */}
        <div ref={setRef(0)} className="opacity-0">
          <MacWindow title="profile.json">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
              <div className="flex-shrink-0 group relative">
                <div className="w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden border-2 border-gray-200 shadow-md transition-all duration-500 group-hover:shadow-xl group-hover:border-blue-300 group-hover:scale-105">
                  <img src="/avatar.jpg" alt={isEn ? 'Xiaoxiao Wu' : '武筱筱'} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <div className="absolute -inset-2 border-2 border-dashed border-blue-200/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-spin-slow" style={{ animation: 'spin 8s linear infinite' }} />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-1">{isEn ? 'Xiaoxiao Wu' : '武筱筱'}</h1>
                <p className="text-sm text-gray-500 mb-1">{isEn ? 'Cybersecurity · Incident Response · Vulnerability Management' : '网络安全 · 应急响应 · 漏洞管理'}</p>
                <p className="text-sm text-gray-400 mb-1">{isEn ? 'KU Leuven' : '鲁汶大学 (KU Leuven)'}</p>
                <p className="text-[11px] text-amber-600 font-medium mb-2">
                  {isEn ? '🎓 Seeking PhD positions in Cybersecurity' : '🎓 正在寻找网络安全方向的 PhD 岗位'}
                </p>
                <div className="flex items-center justify-center md:justify-start gap-1.5 mb-3 flex-wrap">
                  {['Cybersecurity', 'Incident Response', 'LLM Security', 'Pentest', 'HCIP', 'CCNP'].map(tag => (
                    <span key={tag} className="px-2 py-0.5 bg-gray-100 rounded-full text-[11px] text-gray-500 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 border border-transparent transition-all duration-300 cursor-default">{tag}</span>
                  ))}
                </div>
                <button onClick={scrollToContact} className="inline-flex items-center gap-1.5 text-[11px] text-blue-600 hover:text-blue-800 hover:underline transition-colors group/link cursor-pointer bg-transparent border-0 p-0">
                  <Mail className="w-3 h-3 transition-transform duration-300 group-hover/link:scale-110" />
                  {isEn ? 'Get in Touch' : '联系我'}
                </button>
              </div>
            </div>
          </MacWindow>
        </div>

        {/* ABOUT + EDUCATION */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div ref={setRef(1)} className="opacity-0 group">
            <div className="transition-all duration-300 hover:-translate-y-1">
              <MacWindow title="about.md">
                <div className="flex items-center gap-2 mb-3">
                  <FileText className="w-4 h-4 text-gray-500" />
                  <h2 className="font-semibold text-sm text-gray-700">{t.about}</h2>
                </div>
                <p className="text-[13px] text-gray-600 leading-relaxed">
                  {isEn ? (
                    <>I am a Master student at <strong>KU Leuven</strong>, specializing in <strong>cybersecurity</strong> and <strong>LLM-orchestrated blue team defense</strong>. I got my B.Sc. at University of Malaya (GPA 3.64/4.0, Dean&apos;s List ×3). I have hands-on experience in incident response, vulnerability management, and penetration testing. I am the first author of ThreatSage (ICASSP, CCF-B) and won 1st Place at Huawei ICT Competition 2023-2024 Global Finals. <span className="text-amber-600 font-medium">🎓 Currently seeking PhD positions in Cybersecurity — <button onClick={scrollToContact} className="underline hover:text-blue-700 transition-colors cursor-pointer bg-transparent border-0 p-0">feel free to reach out!</button></span></>
                  ) : (
                    <>我是<strong>鲁汶大学</strong>的计算机科学硕士研究生，专攻<strong>网络安全</strong>与<strong>大语言模型蓝队防御</strong>。本科毕业于马来亚大学（GPA 3.64/4.0，连续三年院长荣誉榜）。我有丰富的应急响应、漏洞管理和渗透测试实战经验。我是 ThreatSage 论文的第一作者（ICASSP, CCF-B），并获得华为 ICT 大赛 2023-2024 世界赛第一名。<span className="text-amber-600 font-medium">🎓 正在寻找网络安全方向的 PhD 岗位，<button onClick={scrollToContact} className="underline hover:text-blue-700 transition-colors cursor-pointer bg-transparent border-0 p-0">欢迎随时联系！</button></span></>
                  )}
                </p>
              </MacWindow>
            </div>
          </div>

          <div ref={setRef(2)} className="opacity-0 group" id="education">
            <div className="transition-all duration-300 hover:-translate-y-1">
              <MacWindow title="education.json">
                <div className="flex items-center gap-2 mb-3">
                  <GraduationCap className="w-4 h-4 text-gray-500" />
                  <h2 className="font-semibold text-sm text-gray-700">{t.education}</h2>
                </div>
                <div className="space-y-4">
                  {EDU.map((edu) => (
                    <div key={edu.school} className="group/card p-3 rounded-lg hover:bg-gray-50 transition-all duration-300 cursor-default">
                      <p className="text-[13px] font-semibold text-gray-800 group-hover/card:text-blue-700 transition-colors">{edu.school}</p>
                      <p className="text-[12px] text-gray-500">{edu.degree} · {edu.period}</p>
                      <p className="text-[11px] text-amber-600 mt-0.5">{edu.note}</p>
                    </div>
                  ))}
                </div>
              </MacWindow>
            </div>
          </div>
        </div>

        {/* SKILLS + PUBLICATIONS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div ref={setRef(3)} className="opacity-0 group" id="skills">
            <div className="transition-all duration-300 hover:-translate-y-1">
              <MacWindow title="skills.json">
                <div className="flex items-center gap-2 mb-3">
                  <Wrench className="w-4 h-4 text-gray-500" />
                  <h2 className="font-semibold text-sm text-gray-700">{t.skills}</h2>
                </div>
                <div className="space-y-3">
                  {SKILL_GROUPS.map((group) => (
                    <div key={group.title}>
                      <p className="text-[11px] text-gray-400 font-mono uppercase mb-1.5">{group.title}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {group.skills.map((skill) => (
                          <span key={skill}
                            className="px-2 py-0.5 bg-gray-100 border border-gray-200 rounded text-[11px] text-gray-600 cursor-default transition-all duration-300 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200 hover:shadow-sm hover:scale-105"
                          >{skill}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </MacWindow>
            </div>
          </div>

          <div ref={setRef(4)} className="opacity-0 group" id="research">
            <div className="transition-all duration-300 hover:-translate-y-1">
              <MacWindow title="research.md">
                <div className="flex items-center gap-2 mb-3">
                  <BookOpen className="w-4 h-4 text-gray-500" />
                  <h2 className="font-semibold text-sm text-gray-700">{t.publications}</h2>
                </div>
                <div className="space-y-3 text-[12px] text-gray-600">
                  <div className="p-3 rounded-lg hover:bg-gray-50 transition-all duration-300 cursor-default">
                    <p className="text-gray-700 font-medium text-[13px] leading-snug mb-1">ThreatSage: A Modular Benchmark for LLM-Orchestrated Blue Team Defense Operations</p>
                    <div className="flex flex-wrap gap-1 mb-2">
                      <span className="px-1.5 py-0.5 bg-green-50 text-green-700 rounded text-[10px] border border-green-200">ICASSP (IEEE)</span>
                      <span className="px-1.5 py-0.5 bg-green-50 text-green-700 rounded text-[10px] border border-green-200">CCF-B</span>
                      <span className="px-1.5 py-0.5 bg-amber-50 text-amber-700 rounded text-[10px] border border-amber-200">{isEn ? 'First Author' : '第一作者'}</span>
                    </div>
                    <ul className="mt-1 space-y-1">
                    {t.pub1Bullets.map((bullet, bi) => (
                      <li key={bi} className="flex items-start gap-2 text-[12px] text-gray-600">
                        <span className="text-amber-500 mt-0.5 flex-shrink-0">•</span>
                        <span className="leading-relaxed">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  </div>
                  <div className="pt-2 border-t border-gray-100 p-3 rounded-lg hover:bg-gray-50 transition-all duration-300 cursor-default">
                    <p className="text-gray-700 font-medium text-[13px] leading-snug mb-1">{isEn ? 'Optimization of Link Failure Detection Models Integrating Link Importance Assessment and Community Division' : '融合链路重要性评估与社区划分的链路故障检测模型优化'}</p>
                    <div className="flex flex-wrap gap-1 mb-2 mt-1">
                      <span className="px-1.5 py-0.5 bg-blue-50 text-blue-700 rounded text-[10px] border border-blue-200">BEMIC 2024</span>
                      <span className="px-1.5 py-0.5 bg-blue-50 text-blue-700 rounded text-[10px] border border-blue-200">EI · CPCI</span>
                      <span className="px-1.5 py-0.5 bg-amber-50 text-amber-700 rounded text-[10px] border border-amber-200">{isEn ? 'Co-First Author' : '共同第一作者'}</span>
                    </div>
                    <ul className="mt-1 space-y-1">
                    {t.pub2Bullets.map((bullet, bi) => (
                      <li key={bi} className="flex items-start gap-2 text-[12px] text-gray-600">
                        <span className="text-amber-500 mt-0.5 flex-shrink-0">•</span>
                        <span className="leading-relaxed">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  </div>
                </div>
              </MacWindow>
            </div>
          </div>
        </div>

        {/* EXPERIENCE */}
        <div ref={setRef(5)} className="opacity-0 group" id="experience">
          <div className="transition-all duration-300 hover:-translate-y-1">
            <MacWindow title="experience.log">
              <div className="flex items-center gap-2 mb-4">
                <Code2 className="w-4 h-4 text-gray-500" />
                <h2 className="font-semibold text-sm text-gray-700">{t.experience}</h2>
              </div>
              <div className="space-y-5">
                {EXP.map((exp, i) => (
                  <div key={i} className={`group/card p-3 rounded-lg hover:bg-gray-50 transition-all duration-300 cursor-default ${i < EXP.length - 1 ? 'pb-4 border-b border-gray-100' : ''}`}>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-[13px] font-semibold text-gray-800 group-hover/card:text-blue-700 transition-colors">{exp.company}</p>
                        <p className="text-[11px] text-gray-400">{exp.companyEn}</p>
                      </div>
                      <span className="text-[11px] text-gray-400 font-mono flex-shrink-0">{exp.period}</span>
                    </div>
                    <p className="text-[12px] text-gray-600 mt-1 font-medium">{exp.role}</p>
                    <ul className="mt-2 space-y-1">
                      {exp.duties.map((d, di) => (
                        <li key={di} className="flex items-start gap-2 text-[12px] text-gray-500 group-hover/duty:text-gray-700 transition-colors">
                          <span className="text-amber-500 mt-0.5 flex-shrink-0">·</span>
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </MacWindow>
          </div>
        </div>

        {/* PROJECTS */}
        <div ref={setRef(6)} className="opacity-0 group" id="projects">
          <div className="transition-all duration-300 hover:-translate-y-1">
            <MacWindow title="projects.md">
              <div className="flex items-center gap-2 mb-4">
                <Terminal className="w-4 h-4 text-gray-500" />
                <h2 className="font-semibold text-sm text-gray-700">{t.projects}</h2>
              </div>

              {/* Project 1: SRC */}
              <div className="mb-4 pb-4 border-b border-gray-100">
                <div className="group/src p-3 rounded-lg hover:bg-gray-50 transition-all duration-300 cursor-default">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <p className="text-[13px] font-semibold text-gray-800 flex items-center gap-1.5 group-hover/src:text-blue-700 transition-colors">
                      <Trophy className="w-4 h-4 text-green-600 transition-transform duration-300 group-hover/src:scale-110 group-hover/src:rotate-12" /> {t.proj1Title}
                    </p>
                    <span className="text-[11px] text-gray-400 font-mono flex-shrink-0">{t.proj1Date}</span>
                  </div>
                  <ul className="mt-1 space-y-1">
                    {t.proj1Bullets.map((bullet, bi) => (
                      <li key={bi} className="flex items-start gap-2 text-[11px] text-gray-500 leading-relaxed group-hover/src:text-gray-600 transition-colors">
                        <span className="text-amber-500 mt-0.5 flex-shrink-0">•</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Project 2: Odyssey */}
              <div className="mb-4 pb-4 border-b border-gray-100">
                <div className="group/ody p-3 rounded-lg hover:bg-gray-50 transition-all duration-300 cursor-default">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <p className="text-[13px] font-semibold text-gray-800 flex items-center gap-1.5 group-hover/ody:text-blue-700 transition-colors">
                      <Code2 className="w-4 h-4 text-blue-500 transition-transform duration-300 group-hover/ody:scale-110" /> {t.proj2Title}
                    </p>
                    <span className="text-[11px] text-gray-400 font-mono flex-shrink-0">{t.proj2Date}</span>
                  </div>
                  <ul className="mt-1 space-y-1">
                    {t.proj2Bullets.map((bullet, bi) => (
                      <li key={bi} className="flex items-start gap-2 text-[11px] text-gray-500 leading-relaxed group-hover/ody:text-gray-600 transition-colors">
                        <span className="text-amber-500 mt-0.5 flex-shrink-0">•</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  <a href={t.proj2Link} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 mt-2 text-[11px] text-blue-600 hover:text-blue-800 hover:underline transition-colors"
                  >
                    <Globe className="w-3 h-3" /> {t.proj2Link}
                  </a>
                </div>
              </div>

              {/* Project 3: Security Training */}
              <div>
                <div className="flex items-start justify-between gap-3 mb-1">
                  <p className="text-[13px] font-semibold text-gray-800">{t.proj3Title}</p>
                  <span className="text-[11px] text-gray-400 font-mono flex-shrink-0">{t.proj3Date}</span>
                </div>
                <p className="text-[11px] text-gray-500 mb-3">{t.proj3Intro}</p>
                <div className="space-y-3">
                  {[
                    { icon: <Bug className="w-3.5 h-3.5" />, title: t.sqlLabsTitle, bullets: t.sqlLabsBullets, color: 'rose' },
                    { icon: <Shield className="w-3.5 h-3.5" />, title: t.dvwaTitle, bullets: t.dvwaBullets, color: 'indigo' },
                    { icon: <Bug className="w-3.5 h-3.5" />, title: t.uploadTitle, bullets: t.uploadBullets, color: 'amber' },
                    { icon: <Terminal className="w-3.5 h-3.5" />, title: t.xssTitle, bullets: t.xssBullets, color: 'teal' },
                  ].map((proj, i) => (
                    <div key={i}
                      className="group/proj bg-gray-50/60 rounded-lg p-3 hover:bg-white hover:shadow-md border border-transparent hover:border-gray-200 transition-all duration-300 cursor-default"
                    >
                      <p className="text-[12px] font-semibold text-gray-700 mb-1.5 flex items-center gap-1.5">
                        <span className={`text-${proj.color}-500 transition-transform duration-300 group-hover/proj:scale-110`}>{proj.icon}</span>
                        <span className="group-hover/proj:text-blue-700 transition-colors">{proj.title}</span>
                      </p>
                      <ul className="space-y-1">
                        {proj.bullets.map((b, bi) => (
                          <li key={bi} className="flex items-start gap-2 text-[11px] text-gray-500 leading-relaxed group-hover/proj:text-gray-600 transition-colors">
                            <span className="text-amber-500 mt-0.5 flex-shrink-0">•</span>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </MacWindow>
          </div>
        </div>

        {/* HONORS — Interactive Timeline */}
        <div ref={setRef(7)} className="opacity-0" id="achievements">
          <MacWindow title="awards.timeline">
            <div className="flex items-center gap-2 mb-5">
              <Trophy className="w-4 h-4 text-gray-500" />
              <h2 className="font-semibold text-sm text-gray-700">{t.awards}</h2>
            </div>
            <div className="relative pl-6 md:pl-8">
              <div className="absolute left-2 md:left-3 top-0 bottom-0 w-px bg-gray-200" />
              <div className="space-y-4">
                {TIMELINE.map((item, i) => {
                  const dotColors = ['#22c55e','#6366f1','#d97706','#3b82f6','#f59e0b','#f59e0b','#0891b2','#14b8a6','#64748b','#0ea5e9','#0ea5e9'];
                  return (
                    <div key={i}
                      className="relative group/timeline cursor-default"
                      onMouseEnter={() => setActiveCard(item.date)}
                      onMouseLeave={() => setActiveCard(null)}
                    >
                      <div className="absolute -left-6 md:-left-8 top-1 w-3 h-3 rounded-full border-2 border-white shadow-sm transition-all duration-300 group-hover/timeline:scale-150 group-hover/timeline:shadow-md"
                        style={{ backgroundColor: dotColors[i] }} />
                      <div className={`flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-3 p-3 rounded-xl transition-all duration-300 ${activeCard === item.date ? 'bg-gray-50 shadow-sm -translate-x-1' : 'hover:bg-gray-50/60 hover:-translate-x-0.5'}`}>
                        <span className="text-[11px] font-mono text-gray-400 flex-shrink-0 w-16 pt-0.5">{item.date}</span>
                        <div className="flex-1">
                          <p className="text-[13px] font-semibold text-gray-800 group-hover/timeline:text-blue-700 transition-colors">{item.title}</p>
                          <p className="text-[11px] text-gray-500 mt-0.5">{item.detail}</p>
                          <span className={`inline-block mt-1.5 px-1.5 py-0.5 rounded text-[10px] border transition-all duration-300 group-hover/timeline:shadow-sm ${item.color}`}>
                            {item.badge === 'world' ? (isEn ? 'World' : '世界') :
                             item.badge === 'asia' ? (isEn ? 'Asia' : '亚洲') :
                             item.badge === 'local' ? (isEn ? 'National' : '国家') :
                             item.badge === 'cert' ? (isEn ? 'Cert' : '认证') :
                             item.badge === 'kaggle' ? 'Kaggle' :
                             item.badge === 'comp' ? (isEn ? 'Comp' : '竞赛') :
                             isEn ? 'Paper' : '论文'}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </MacWindow>
        </div>

        {/* CERTIFICATIONS */}
        <div ref={setRef(8)} className="opacity-0 group">
          <div className="transition-all duration-300 hover:-translate-y-1">
            <MacWindow title="certifications.csv">
              <div className="flex items-center gap-2 mb-3">
                <Shield className="w-4 h-4 text-gray-500" />
                <h2 className="font-semibold text-sm text-gray-700">{t.certifications}</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { color: 'bg-amber-300', title: t.cert1, accent: 'amber' },
                  { color: 'bg-green-400', title: t.cert2, accent: 'green' },
                  { color: 'bg-blue-400', title: t.cert3, accent: 'blue' },
                  { color: 'bg-red-400', title: t.cert4, accent: 'red' },
                ].map((cert, i) => (
                  <div key={i}
                    className="group/cert flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-all duration-300 cursor-default"
                  >
                    <div className={`w-1 h-full min-h-[36px] ${cert.color} rounded-full flex-shrink-0 transition-all duration-300 group-hover/cert:w-1.5`} />
                    <p className="text-[13px] font-semibold text-gray-800 group-hover/cert:text-gray-900 transition-colors">{cert.title}</p>
                  </div>
                ))}
              </div>
            </MacWindow>
          </div>
        </div>

        {/* CONTACT */}
        <div ref={setRef(9)} className="opacity-0 group" id="contact">
          <div className="transition-all duration-300 hover:-translate-y-1">
            <MacWindow title="contact.sh">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-gray-800 mb-1">{t.ready}</p>
                  <p className="text-xs text-gray-500">{t.contactDesc}</p>
                </div>
                <div className="flex items-center gap-3">
                  <a href="mailto:xhyhwxx202509@126.com"
                    className="group/mail flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-lg text-xs font-medium hover:bg-blue-600 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
                  >
                    <Mail className="w-3.5 h-3.5 transition-transform duration-300 group-hover/mail:scale-110" />{t.email}
                  </a>
                  <a href="https://www.linkedin.com/in/xiaoxiao-wu-18a2a6226" target="_blank" rel="noopener noreferrer"
                    className="group/li flex items-center gap-2 px-4 py-2 bg-[#0077b5] text-white rounded-lg text-xs font-medium hover:bg-[#005a8a] transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
                  >
                    <svg className="w-3.5 h-3.5 transition-transform duration-300 group-hover/li:scale-110" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                    LinkedIn
                  </a>
                  <div className="flex items-center gap-1.5 text-xs text-gray-500">
                    <MapPin className="w-3 h-3" />
                    <span>{t.location}</span>
                  </div>
                </div>
              </div>
            </MacWindow>
          </div>
        </div>

        <div className="text-center pt-8 pb-4">
          <p className="text-[11px] text-gray-400 font-mono">{'>'} {t.copyright}</p>
        </div>
      </div>
    </div>
  );
}
