import { useScrollReveal } from '../hooks/useScrollReveal';

const SKILL_GROUPS = [
  {
    title: '脚本与编程语言',
    skills: ['Python', 'Java', 'Shell / Bash', 'Windows DOS'],
  },
  {
    title: '前端与数据库',
    skills: ['React.js', 'Vue.js', 'HTML5 / CSS3', 'MongoDB', 'RESTful API'],
  },
  {
    title: '网络与路由交换',
    skills: ['OSPF', 'BGP', 'VLAN', '华为设备', '思科设备', 'ACL'],
  },
  {
    title: '渗透测试工具',
    skills: ['Nmap', 'Burp Suite', 'Metasploit', '蚁剑', 'Nessus'],
  },
  {
    title: '漏洞攻防',
    skills: ['SQL 注入', 'XSS', '文件上传', 'RCE', '弱口令爆破'],
  },
  {
    title: '系统与运维',
    skills: ['Linux 网络配置', '日志分析', '安全巡检', '故障定位'],
  },
];

export default function SkillsMatrix() {
  const ref = useScrollReveal<HTMLElement>({
    y: 60,
    duration: 0.8,
    stagger: 0.08,
    childSelector: '.skill-group',
  });

  return (
    <section
      ref={ref}
      id="skills"
      className="relative w-full py-[80px] md:py-[120px] bg-cyber-black"
    >
      <div className="max-w-[1200px] mx-auto px-4 md:px-12">
        {/* Section title */}
        <div className="text-center mb-16 md:mb-20">
          <span className="font-mono text-sm text-cyber-amber tracking-wider uppercase">
            {'>'} SKILLS MATRIX
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-cyber-white mt-3">
            技能矩阵
          </h2>
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.title}
              className="skill-group bg-cyber-surface border border-cyber-border rounded-sm p-5 hover:border-cyber-amber/40 hover:bg-cyber-amber/[0.02] transition-all duration-300"
            >
              <h3 className="font-mono text-xs text-cyber-amber tracking-wider uppercase mb-4">
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 border border-cyber-border rounded-sm font-mono text-xs text-cyber-gray hover:border-cyber-amber hover:text-cyber-amber hover:bg-cyber-amber/5 transition-all duration-200 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
