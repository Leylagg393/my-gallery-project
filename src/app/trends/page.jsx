const trends = [
  { 
    id: "01", 
    name: "Glassmorphism 2.0", 
    status: "Active", 
    desc: "Глубокое размытие фона с тонкими светящимися границами.",
    tag: "UI Design" 
  },
  { 
    id: "02", 
    name: "Bento Grids", 
    status: "Hot", 
    desc: "Структурирование контента в аккуратные прямоугольные блоки.",
    tag: "Layout" 
  },
  { 
    id: "03", 
    name: "Mesh Gradients", 
    status: "Trending", 
    desc: "Плавные, «жидкие» цветовые переходы на фоне.",
    tag: "Visuals" 
  },
  { 
    id: "04", 
    name: "Micro-interactions", 
    status: "New", 
    desc: "Маленькие анимации, которые делают интерфейс живым.",
    tag: "UX" 
  }
];

const Trends = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 pb-20">
      <div className="mb-16 text-center md:text-left">
        <h1 className="text-5xl font-bold tracking-tight mb-4">Design Trends</h1>
        <p className="text-gray-500 text-lg">Что формирует облик цифрового мира в 2026 году.</p>
      </div>

      <div className="flex flex-col gap-6">
        {trends.map((trend) => (
          <div 
            key={trend.id} 
            className="glass group p-8 rounded-\[32px\] flex flex-col md:flex-row items-start md:items-center justify-between hover:bg-white/10 transition-all duration-500 cursor-default"
          >
            <div className="flex items-center gap-8">
              <span className="text-4xl font-black text-white/10 group-hover:text-blue-500/40 transition-colors tracking-tighter">
                {trend.id}
              </span>
              
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="text-2xl font-bold text-white">{trend.name}</h3>
                  <span className="text-[10px] px-2 py-0.5 rounded-full border border-blue-500/50 text-blue-400 uppercase font-bold tracking-widest">
                    {trend.tag}
                  </span>
                </div>
                <p className="text-gray-400 max-w-md text-sm leading-relaxed">
                  {trend.desc}
                </p>
              </div>
            </div>

            <div className="mt-4 md:mt-0 flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
              <span className="text-xs font-medium text-gray-500 uppercase tracking-widest">
                {trend.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Trends;