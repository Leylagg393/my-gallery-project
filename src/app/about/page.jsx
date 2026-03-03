const About = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 pb-20">
      <div className="flex flex-col items-center text-center mb-16">
        <div className="w-32 h-32 glass rounded-full flex items-center justify-center text-5xl shadow-2xl shadow-blue-500/20 mb-8 animate-bounce-slow">
          ✨
        </div>
        <h1 className="text-5xl font-bold tracking-tight mb-4">About AURA</h1>
        <p className="text-blue-400 font-medium tracking-widest uppercase text-sm">
          Digital Aesthetics & Minimalist Code
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        <div className="space-y-6 text-gray-300 leading-relaxed">
          <p>
            <span className="text-white font-semibold text-lg">AURA</span> — это концептуальная галерея, созданная для демонстрации того, как современный веб-дизайн может сочетать в себе легкость интерфейса и мощь технологий.
          </p>
          <p>
            Проект построен на принципах <span className="text-white italic">Glassmorphism</span>: 
            использование матовых прозрачных слоев, ярких акцентов и продуманной типографики. Это не просто сайт, это исследование визуального опыта.
          </p>
        </div>

        <div className="glass p-8 rounded-\[32px\] border-white/5">
          <h3 className="text-xl font-bold mb-6 text-white">Technology Stack</h3>
          <div className="flex flex-wrap gap-3">
            {["Next.js 15", "React", "Tailwind CSS", "JavaScript ES6", "Framer Motion", "Vercel"].map((tech) => (
              <span 
                key={tech} 
                className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-gray-400 hover:text-blue-400 hover:border-blue-400/50 transition-all cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
          
          <div className="mt-8 pt-6 border-t border-white/10">
            <p className="text-xs text-gray-500 leading-relaxed">
              Сайт оптимизирован для высокой производительности и плавных переходов между разделами.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-20 text-center italic text-gray-500 max-w-xl mx-auto border-l-2 border-blue-500/30 pl-6">
        "Simplicity is the final achievement. After one has played a vast quantity of notes and more notes, it is simplicity that emerges as the crowning reward of art." 
        <span className="block mt-2 not-italic font-bold text-gray-400">— Frédéric Chopin</span>
      </div>
    </div>
  );
};

export default About;