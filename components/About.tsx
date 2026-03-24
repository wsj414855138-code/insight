import React from 'react';
import { Code2, TrendingUp, Zap, Users } from 'lucide-react';

const About: React.FC = () => {
  const advantages = [
    {
      icon: <Code2 className="w-6 h-6" />,
      title: '技术基因',
      description: '计算机科学专业背景，理解产品架构与数据逻辑，能与技术团队无缝对话。',
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: '增长驱动',
      description: '擅长用数据驱动决策，搭建增长模型，将市场投入转化为可量化的业务成果。',
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: '跨界融合',
      description: '技术视角 + 市场洞察的双重能力，在产品、技术、市场三方之间架起桥梁。',
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: '大厂历练',
      description: '多段头部互联网公司经验，熟悉大规模用户运营体系与品牌建设方法论。',
    },
  ];

  return (
    <section id="about" className="py-32 relative">
      <div className="section-divider mb-32" />
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="animate-on-scroll mb-20">
          <p className="text-brand-400 text-sm font-semibold tracking-widest uppercase mb-4">About Me</p>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            不只是市场人，<br />
            是懂技术的<span className="text-gradient">增长操盘手</span>
          </h2>
          <p className="text-gray-400 max-w-2xl text-lg leading-relaxed">
            从写代码到做增长，这不是转行，而是进化。计算机科学教会了我结构化思维和系统化解决问题的能力——这恰恰是市场运营中最稀缺的素质。当大多数市场人还在凭直觉做决策时，我已经用数据模型验证了每一个假设。
          </p>
        </div>

        {/* Advantage cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {advantages.map((item, index) => (
            <div
              key={index}
              className="animate-on-scroll glass-card rounded-2xl p-8"
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <div className="w-12 h-12 rounded-xl bg-brand-500/10 flex items-center justify-center text-brand-400 mb-5">
                {item.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{item.title}</h3>
              <p className="text-gray-400 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
