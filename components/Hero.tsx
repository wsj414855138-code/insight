import React from 'react';
import { ArrowDown, Sparkles } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center hero-gradient overflow-hidden">
      {/* Floating orbs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-brand-500/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/8 rounded-full blur-3xl animate-float" style={{ animationDelay: '-3s' }} />
      <div className="absolute top-1/2 right-1/3 w-48 h-48 bg-blue-500/5 rounded-full blur-2xl animate-pulse-slow" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Tag */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 animate-fade-in">
          <Sparkles className="w-4 h-4 text-brand-400" />
          <span className="text-sm text-gray-300">10 年市场运营经验 · 计算机科学背景</span>
        </div>

        {/* Main headline */}
        <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 animate-fade-in-up">
          <span className="text-white">用</span>
          <span className="text-gradient"> 技术思维 </span>
          <br />
          <span className="text-white">驱动商业增长</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-12 animate-fade-in-up leading-relaxed" style={{ animationDelay: '0.2s' }}>
          计算机专业出身，深耕市场运营十年。
          <br className="hidden md:block" />
          我理解每一行代码背后的产品逻辑，也懂得如何将技术能力转化为市场势能。
        </p>

        {/* Stats */}
        <div className="flex justify-center gap-12 md:gap-16 mb-16 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-white">10+</div>
            <div className="text-sm text-gray-500 mt-1">年行业经验</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-white">3</div>
            <div className="text-sm text-gray-500 mt-1">段大厂经历</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-white">CS</div>
            <div className="text-sm text-gray-500 mt-1">专业背景</div>
          </div>
        </div>

        {/* Scroll indicator */}
        <a href="#about" className="inline-flex flex-col items-center gap-2 text-gray-500 hover:text-brand-400 transition-colors animate-fade-in" style={{ animationDelay: '0.8s' }}>
          <span className="text-xs">了解更多</span>
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </a>
      </div>
    </section>
  );
};

export default Hero;
