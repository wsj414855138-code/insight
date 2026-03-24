import React from 'react';
import { Building2, ChevronRight } from 'lucide-react';
import { Experience as ExperienceType } from '../types';

const experiences: ExperienceType[] = [
  {
    id: '1',
    company: '某头部互联网大厂',
    role: '高级市场运营经理',
    period: '2021 - 至今',
    description: '负责核心业务线的品牌营销与用户增长策略，统筹线上线下全渠道运营。',
    highlights: [
      '主导品牌升级项目，用户认知度提升 40%',
      '搭建数据驱动的增长体系，获客成本降低 35%',
      '管理跨部门项目组，协调产品、技术、设计等多个团队',
    ],
    tags: ['品牌策略', '用户增长', '数据分析', '团队管理'],
    isMajor: true,
  },
  {
    id: '2',
    company: '知名科技公司',
    role: '市场运营负责人',
    period: '2018 - 2021',
    description: '从 0 到 1 搭建市场运营体系，带领团队完成多个重要产品的市场推广。',
    highlights: [
      '从零搭建市场运营团队（5→15人）',
      '策划并执行年度品牌活动，曝光量突破 1 亿',
      '建立 Marketing Tech 工具链，提升团队运营效率 60%',
    ],
    tags: ['团队搭建', '品牌活动', 'MarTech', '内容营销'],
    isMajor: true,
  },
  {
    id: '3',
    company: '大型互联网平台',
    role: '市场运营专员 → 主管',
    period: '2015 - 2018',
    description: '从执行层成长为管理层，深度参与产品的市场定位与推广全链路。',
    highlights: [
      '负责核心产品的社交媒体运营，粉丝增长 200%+',
      '策划多场线上裂变活动，单次活动带来 50 万+ 新用户',
      '利用技术背景搭建自动化运营工具，节省 70% 重复工作',
    ],
    tags: ['社交媒体', '裂变增长', '自动化', '用户运营'],
    isMajor: true,
  },
  {
    id: '4',
    company: '初创科技公司',
    role: '市场 & 增长',
    period: '2014 - 2015',
    description: '以技术背景加入初创团队，负责产品早期的市场推广和用户获取。',
    highlights: [
      '独立完成产品官网搭建与 SEO 优化',
      '建立早期用户社区，积累种子用户 10,000+',
      '设计并实现用户行为追踪系统',
    ],
    tags: ['全栈增长', 'SEO', '社区运营', '技术营销'],
    isMajor: false,
  },
];

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-32 relative">
      <div className="section-divider mb-32" />
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="animate-on-scroll mb-20">
          <p className="text-brand-400 text-sm font-semibold tracking-widest uppercase mb-4">Experience</p>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            十年磨一剑
          </h2>
          <p className="text-gray-400 max-w-2xl text-lg">
            从初创公司到行业头部，每一步都在积累对市场和技术的深层理解。
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px timeline-line" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={exp.id}
                className="animate-on-scroll relative pl-8 md:pl-20"
                style={{ transitionDelay: `${index * 0.15}s` }}
              >
                {/* Timeline dot */}
                <div className={`absolute left-0 md:left-8 top-2 w-3 h-3 rounded-full -translate-x-1/2 ${
                  exp.isMajor
                    ? 'bg-brand-500 shadow-lg shadow-brand-500/50'
                    : 'bg-gray-600'
                }`} />

                {/* Card */}
                <div className="glass-card rounded-2xl p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <Building2 className={`w-5 h-5 ${exp.isMajor ? 'text-brand-400' : 'text-gray-500'}`} />
                        <h3 className="text-xl font-semibold text-white">{exp.company}</h3>
                        {exp.isMajor && (
                          <span className="px-2 py-0.5 rounded-full bg-brand-500/10 text-brand-400 text-xs font-medium">
                            大厂
                          </span>
                        )}
                      </div>
                      <p className="text-brand-300 font-medium">{exp.role}</p>
                    </div>
                    <span className="text-sm text-gray-500 font-mono">{exp.period}</span>
                  </div>

                  <p className="text-gray-400 mb-5">{exp.description}</p>

                  {/* Highlights */}
                  <ul className="space-y-2 mb-5">
                    {exp.highlights.map((highlight, i) => (
                      <li key={i} className="flex items-start gap-2 text-gray-300">
                        <ChevronRight className="w-4 h-4 text-brand-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 text-gray-400 border border-white/5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
