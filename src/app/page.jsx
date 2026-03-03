import Link from 'next/link';

const Home = () => {
  return (
    <div className="max-w-6xl mx-auto flex flex-col items-center justify-center min-h-[70vh] text-center">
    
      <div className="glass px-4 py-1 rounded-full text-xs font-medium text-blue-400 mb-6 uppercase tracking-widest animate-fade-in">
        Digital Art Platform 2026
      </div>

   
      <h1 className="text-5xl md:text-8xl font-bold tracking-tighter mb-8 leading-tight">
        Experience the <br />
        <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-purple-600">
          Aura of Design
        </span>
      </h1>

  
      <p className="max-w-2xl text-gray-400 text-lg md:text-xl mb-10 leading-relaxed">
        Погрузитесь в курируемую галерею цифровых трендов и эстетических концепций. 
        Минимализм, матовое стекло и чистый код в одном проекте.
      </p>

   
      <div className="flex flex-col sm:flex-row gap-4">
        <Link href="/gallery" className="px-8 py-4 bg-white text-black rounded-full font-semibold hover:bg-gray-200 transition-all hover:scale-105">
          Explore Gallery
        </Link>
        
        <Link href="/about" className="px-8 py-4 glass rounded-full font-semibold hover:bg-white/10 transition-all">
          Learn More
        </Link>
      </div>

      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mt-24 w-full max-w-4xl opacity-50">
        <div className="flex flex-col">
          <span className="text-2xl font-bold">24/7</span>
          <span className="text-xs uppercase tracking-widest">Inspiration</span>
        </div>
        <div className="flex flex-col">
          <span className="text-2xl font-bold">4K</span>
          <span className="text-xs uppercase tracking-widest">Resolution</span>
        </div>
        <div className="hidden md:flex flex-col">
          <span className="text-2xl font-bold">100%</span>
          <span className="text-xs uppercase tracking-widest">Aesthetic</span>
        </div>
      </div>
    </div>
  );
};

export default Home;