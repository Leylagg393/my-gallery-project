"use client";
import { useParams } from "next/navigation";

const CollectionDetail = () => {
  const { slug } = useParams();

  return (
    <div className="max-w-6xl mx-auto px-4 pb-20">
      <div className="glass p-20 rounded-[60px] text-center mb-16 bg-linear-to-br from-blue-600/10 to-purple-600/10 border-white/5">
        <h1 className="text-7xl font-bold capitalize mb-4">{slug?.replace('-', ' ')}</h1>
        <p className="text-gray-400 max-w-lg mx-auto uppercase tracking-[0.2em] text-sm">
          A curated selection of 12 masterpiece assets
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <div key={i} className="glass aspect-square rounded-3xl flex items-center justify-center group cursor-pointer hover:border-white/30 transition-all">
            <span className="text-white/10 group-hover:text-white/40 transition-colors text-4xl font-bold italic">
              Asset {i}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CollectionDetail;