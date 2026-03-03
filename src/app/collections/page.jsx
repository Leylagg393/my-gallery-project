import Link from 'next/link';

const collections = [
  { title: "Ethereal Light", count: "12 Items", gradient: "from-blue-500/20" },
  { title: "Neo Brutalism", count: "8 Items", gradient: "from-orange-500/20" },
];

const Collections = () => {
  return (
    <div className="max-w-6xl mx-auto p-10">
      <h1 className="text-4xl font-bold mb-10">Collections</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {collections.map((col) => {
          const slug = col.title.toLowerCase().replace(" ", "-");

          return (
            <Link href={`/collections/${slug}`} key={col.title}>
              <div className={`glass p-12 rounded-[40px] bg-linear-to-br ${col.gradient} hover:scale-[1.02] transition-all cursor-pointer border border-white/5`}>
                <span className="text-sm opacity-50">{col.count}</span>
                <h2 className="text-3xl font-bold mt-2">{col.title}</h2>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Collections;