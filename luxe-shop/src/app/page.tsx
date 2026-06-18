import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-[#f5f0eb] py-20 md:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block text-sm font-light tracking-[0.2em] text-gray-500 uppercase mb-4">
                Nieuwe Collectie
              </span>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-[#1a1a1a] mb-6 tracking-tight">
                Elegance <br />Redefined
              </h1>
              <p className="text-lg text-gray-600 max-w-md mb-8 leading-relaxed">
                Ontdek ons nieuwe assortiment voor het seizoen. Minimalistisch design, maximale impact.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/shop"
                  className="bg-[#1a1a1a] text-white px-8 py-4 text-sm tracking-wider hover:bg-[#333] transition-colors"
                >
                  SHOP NU
                </Link>
                <Link
                  href="/collectie"
                  className="border border-[#1a1a1a] text-[#1a1a1a] px-8 py-4 text-sm tracking-wider hover:bg-[#1a1a1a] hover:text-white transition-colors"
                >
                  BEKIJK COLLECTIE
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-[#e8e0d8] rounded-lg overflow-hidden">
                <Image
                  src="/images/hero-fashion.jpg"
                  alt="Elegance Redefined"
                  width={600}
                  height={600}
                  className="object-cover w-full h-full"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-light text-center mb-12 tracking-wider">CATEGORIEËN</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {["DAMES", "HEREN", "ACCESSOIRES", "SALE"].map((cat) => (
              <div
                key={cat}
                className="bg-[#f5f0eb] aspect-square flex items-center justify-center hover:bg-[#e8e0d8] transition-colors cursor-pointer"
              >
                <span className="text-sm tracking-wider font-light">{cat}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
