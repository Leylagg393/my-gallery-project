import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
      <div className="glass px-8 py-4 rounded-full flex items-center gap-8">
        <Link href="/" className="font-bold hover:opacity-70 transition">AURA</Link>
        <div className="flex gap-6 text-sm font-medium">
          <Link href="/gallery" className="hover:text-blue-400 transition">Gallery</Link>
          <Link href="/collections" className="hover:text-blue-400 transition">Collections</Link>
          <Link href="/trends" className="hover:text-blue-400 transition">Trends</Link>
          <Link href="/about" className="hover:text-blue-400 transition">About</Link>
        </div>
      </div>
    </nav>
  );
}