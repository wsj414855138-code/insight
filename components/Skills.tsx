import React from 'react';
import { Monitor, Megaphone, GitMerge } from 'lucide-react';

interface SkillGroup {
  title: string;
  icon: React.ReactNode;
  color: string;
  skills: { name: string; level: number }[];
}

const skillGroups: SkillGroup[] = [
  {
    title: '技术能力',
    icon: <Monitor className="w-5 h-5" />,
    color: 'from-blue-500 to-cyan-400',
    skills: [
      { name: 'SQL & 数据分析', level: 90 },
      { name: 'Python / 自动化脚本', level: 75 },
      { name: 'Web 前端开发', level: 70 },
      { name: 'BI 工具 (Tableau/Power BI)', level: 85 },
      { name: 'API 对接 & 技术文档', level: 80 },
    ],
  },
  {
    title: '市场运营',
    icon: <Megaphone className="w-5 h-5" />,
    color: 'from-brand-500 to-purple-400',
    skills: [
      { name: '品牌策略 & 定位', level: 95 },
      { name: '用户增长 & 裂变', level: 90 },
      { name: '内容营销 & 社媒运营', level: 90 },
      { name: '市场活动策划与执行', level: 85 },
      { name: '预算管理 & ROI 优化', level: 85 },
    ],
  },
  {
    title: '跨界优势',
    icon: <GitMerge className="w-5 h-5" />,
    color: 'from-amber-500 to-orange-400',
    skills: [
      { name: 'MarTech 工具链搭建', level: 90 },
      { name: '数据驱动决策', level: 95 },
      { name: '产品-市场协同', level: 85 },
      { name: '技术团队沟通', level: 90 },
      { name: 'Growth Hacking', level: 85 },
    ],
  },
];

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-32 relative">
      <div className="section-divider mb-32" />
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="animate-on-scroll mb-20">
          <p className="text-brand-400 text-sm font-semibold tracking-widest uppercase mb-4">Skills</p>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            技术 <span className="text-gradient">×</span> 市场
          </h2>
          <p className="text-gray-400 max-w-2xl text-lg">
            当技术能力与市场洞察交叉，产生的不是简单的加法，而是乘法效应。
          </p>
        </div>

        {/* Skill groups */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skillGroups.map((group, groupIndex) => (
            <div
              key={group.title}
              className="animate-on-scroll glass-card rounded-2xl p-8"
              style={{ transitionDelay: `${groupIndex * 0.15}s` }}
            >
              <div className="flex items-center gap-3 mb-8">
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${group.color} bg-opacity-10 flex items-center justify-center text-white`}>
                  {group.icon}
                </div>
                <h3 className="text-lg font-semibold text-white">{group.title}</h3>
              </div>

              <div className="space-y-5">
                {group.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-300">{skill.name}</span>
                      <span className="text-xs text-gray-500 font-mono">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${group.color} transition-all duration-1000 ease-out`}
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tools section */}
        <div className="animate-on-scroll mt-16 glass-card rounded-2xl p-8">
          <h3 className="text-lg font-semibold text-white mb-6">常用工具 & 平台</h3>
          <div className="flex flex-wrap gap-3">
            {[
              'Google Analytics', 'Tableau', 'SQL', 'Python',
              'HubSpot', 'Mixpanel', 'Figma', 'Notion',
              'Google Ads', 'Facebook Ads', 'Appsflyer',
              'Jira', 'Confluence', 'Slack', 'GitHub',
              'ChatGPT / AI 工具', 'A/B Testing',
            ].map((tool) => (
              <span
                key={tool}
                className="px-4 py-2 rounded-full text-sm bg-white/5 text-gray-300 border border-white/5 hover:border-brand-500/30 hover:text-brand-300 transition-colors cursor-default"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
