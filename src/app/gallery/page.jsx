import Link from 'next/link';

const galleryData = [
  { id: "1", title: "Abstract Flow", img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000" },
  { id: "2", title: "Minimal Geometry", img: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=1000" },
];

const Gallery = () => {
  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-10 text-white">Gallery</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {galleryData.map((item) => (
          <Link href={`/gallery/${item.id}`} key={item.id} className="group">
            <div className="glass overflow-hidden rounded-3xl border border-white/10 hover:border-white/30 transition-all">
              <img src={item.img} alt={item.title} className="w-full h-64 object-cover" />
              <div className="p-4 text-white font-medium">{item.title}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Gallery;