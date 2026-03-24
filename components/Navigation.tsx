import React, { useState, useEffect } from 'react';

const navItems = [
  { id: 'about', label: '关于我', href: '#about' },
  { id: 'experience', label: '工作经历', href: '#experience' },
  { id: 'skills', label: '核心能力', href: '#skills' },
  { id: 'contact', label: '联系方式', href: '#contact' },
];

const Navigation: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = navItems.map(item => item.id);
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 200) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? 'glass py-3' : 'py-6 bg-transparent'
    }`}>
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <a href="#" className="text-xl font-bold text-gradient">
          Portfolio
        </a>
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={`text-sm font-medium transition-colors duration-300 ${
                activeSection === item.id
                  ? 'text-brand-400'
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="px-5 py-2 rounded-full bg-brand-600 hover:bg-brand-500 text-white text-sm font-medium transition-all duration-300 hover:shadow-lg hover:shadow-brand-500/25"
          >
            取得联系
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
