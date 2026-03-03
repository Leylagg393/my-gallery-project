import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="mt-20 pb-10 px-6">
  
      <div className="w-full h-px bg-white/10 mb-10" />
      
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">

        <div className="flex flex-col items-center md:items-start">
          <span className="font-bold text-xl tracking-tighter">AURA</span>
          <p className="text-gray-500 text-sm mt-2">
            © 2026 Digital Gallery Concept.
          </p>
        </div>


        <div className="flex gap-8 text-sm text-gray-400">
          <Link href="/gallery" className="hover:text-white transition">Gallery</Link>
          <Link href="/about" className="hover:text-white transition">About</Link>
          <Link href="/privacy" className="hover:text-white transition">Privacy</Link>
        </div>

  
        <div className="flex gap-5">
          <div className="w-8 h-8 glass rounded-full flex items-center justify-center text-xs hover:scale-110 transition cursor-pointer">
            IG
          </div>
          <div className="w-8 h-8 glass rounded-full flex items-center justify-center text-xs hover:scale-110 transition cursor-pointer">
            TW
          </div>
          <div className="w-8 h-8 glass rounded-full flex items-center justify-center text-xs hover:scale-110 transition cursor-pointer">
            GH
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;