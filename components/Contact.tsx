import React from 'react';
import { Mail, MapPin, Linkedin, Github, ArrowUpRight } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-32 relative">
      <div className="section-divider mb-32" />
      <div className="max-w-6xl mx-auto px-6">
        <div className="animate-on-scroll text-center mb-16">
          <p className="text-brand-400 text-sm font-semibold tracking-widest uppercase mb-4">Contact</p>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            开启下一段旅程
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto text-lg">
            如果你正在寻找一位既懂技术又懂市场的人才，我很期待与你交流。
          </p>
        </div>

        <div className="animate-on-scroll max-w-2xl mx-auto">
          {/* Main CTA */}
          <div className="glass-card rounded-2xl p-10 text-center mb-8">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-brand-500 to-purple-500 flex items-center justify-center mx-auto mb-6 animate-glow">
              <Mail className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">与我取得联系</h3>
            <p className="text-gray-400 mb-8">
              无论是工作机会、项目合作还是随意聊聊，都欢迎。
            </p>
            <a
              href="mailto:your.email@example.com"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-500 hover:to-brand-400 text-white font-semibold transition-all duration-300 hover:shadow-xl hover:shadow-brand-500/25 hover:-translate-y-0.5"
            >
              发送邮件
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Info cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="glass-card rounded-xl p-5 text-center">
              <MapPin className="w-5 h-5 text-brand-400 mx-auto mb-2" />
              <p className="text-sm text-gray-400">中国 · 待定城市</p>
            </div>
            <a
              href="#"
              className="glass-card rounded-xl p-5 text-center group"
            >
              <Linkedin className="w-5 h-5 text-brand-400 mx-auto mb-2" />
              <p className="text-sm text-gray-400 group-hover:text-brand-300 transition-colors">LinkedIn</p>
            </a>
            <a
              href="#"
              className="glass-card rounded-xl p-5 text-center group"
            >
              <Github className="w-5 h-5 text-brand-400 mx-auto mb-2" />
              <p className="text-sm text-gray-400 group-hover:text-brand-300 transition-colors">GitHub</p>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
