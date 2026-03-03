"use client";
import { useParams } from "next/navigation";
import Link from "next/link";

const GalleryDetail = () => {
  const { id } = useParams();

  const item = {
    title: "Abstract Flow",
    category: "Digital Art",
    year: "2026",
    description: "Это глубокое исследование взаимодействия света и матовых текстур в цифровом пространстве. Работа вдохновлена концепцией 'Ауры' и прозрачности.",
    img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000"
  };

  return (
    <div className="max-w-6xl mx-auto px-4 pb-20">
      <Link href="/gallery" className="text-gray-500 hover:text-white transition mb-8 inline-block">
        ← Back to Gallery
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="glass p-2 rounded-[40px] overflow-hidden shadow-2xl">
          <img src={item.img} alt={item.title} className="w-full h-\[500px\] object-cover rounded-[38px]" />
        </div>

        <div className="space-y-8">
          <div>
            <span className="text-blue-400 font-bold uppercase tracking-widest text-xs">{item.category} • {item.year}</span>
            <h1 className="text-6xl font-black mt-4 tracking-tighter">{item.title}</h1>
          </div>
          
          <p className="text-gray-400 text-xl leading-relaxed">
            {item.description}
          </p>

          <div className="flex gap-4">
            <button className="glass px-8 py-4 rounded-full font-bold hover:bg-white/10 transition">
              Download 4K
            </button>
            <button className="bg-white text-black px-8 py-4 rounded-full font-bold hover:bg-gray-200 transition">
              Collect NFT
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GalleryDetail;