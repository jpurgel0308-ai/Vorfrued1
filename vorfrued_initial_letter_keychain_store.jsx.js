export default function VorfruedInitialStore() {
  const letters = [
    "A", "B", "C", "D", "E", "F", "G", "H",
    "I", "J", "K", "L"
  ];

  return (
    <div className="min-h-screen bg-[#f6f1ea] text-[#2c2c2c] font-sans">
      {/* Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/70 border-b border-[#e6ddd2] shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-3xl font-bold tracking-wide text-[#5f6f52]">
            Vorfrued
          </h1>

          <nav className="hidden md:flex gap-8 text-sm font-medium">
            <a href="#home" className="hover:text-[#5f6f52] transition">
              Home
            </a>
            <a href="#products" className="hover:text-[#5f6f52] transition">
              Products
            </a>
            <a href="#about" className="hover:text-[#5f6f52] transition">
              About
            </a>
            <a href="#contact" className="hover:text-[#5f6f52] transition">
              Contact
            </a>
          </nav>

          <button className="bg-[#5f6f52] text-white px-5 py-2 rounded-full hover:scale-105 transition">
            Cart
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-14 items-center"
      >
        <div>
          <p className="uppercase tracking-[0.3em] text-sm text-[#7d8f69] mb-4">
            Personalized Letter Keychains
          </p>

          <h2 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Carry Your Initial in Style.
          </h2>

          <p className="text-lg text-gray-600 mb-8 max-w-xl">
            Discover aesthetic and elegant alphabet keychains made to match your
            personality. Choose your favorite initial letter and make it uniquely yours.
          </p>

          <div className="flex gap-4 flex-wrap">
            <button className="bg-black text-white px-7 py-3 rounded-full hover:scale-105 transition shadow-lg">
              Shop Now
            </button>

            <button className="border border-black px-7 py-3 rounded-full hover:bg-black hover:text-white transition">
              Explore Collection
            </button>
          </div>
        </div>

        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1200&auto=format&fit=crop"
            alt="Keychain Collection"
            className="rounded-[2rem] shadow-2xl object-cover h-[600px] w-full"
          />

          <div className="absolute bottom-6 left-6 bg-white/70 backdrop-blur-lg p-5 rounded-3xl shadow-lg">
            <p className="text-sm text-gray-500">Best Seller</p>
            <h3 className="font-bold text-xl">Golden Initial Collection</h3>
          </div>
        </div>
      </section>

      {/* Product Section */}
      <section id="products" className="px-6 py-20 bg-[#efe7dc]">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-12">
            <div>
              <p className="uppercase tracking-[0.3em] text-sm text-[#7d8f69] mb-3">
                Featured Collection
              </p>
              <h2 className="text-4xl font-bold">
                Initial Letter Keychains
              </h2>
            </div>

            <button className="text-sm hover:underline">
              View All
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {letters.map((letter, index) => (
              <div
                key={index}
                className="bg-white rounded-[2rem] overflow-hidden shadow-lg hover:-translate-y-2 hover:shadow-2xl transition duration-300"
              >
                <div className="h-64 bg-gradient-to-br from-[#d8c3a5] to-[#f6f1ea] flex items-center justify-center relative">
                  <div className="text-8xl font-bold text-[#5f6f52] drop-shadow-md">
                    {letter}
                  </div>

                  <button className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-md hover:scale-110 transition">
                    ❤
                  </button>
                </div>

                <div className="p-6">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-semibold">
                      Letter {letter} Keychain
                    </h3>
                    <p className="font-bold">$14.99</p>
                  </div>

                  <button className="w-full bg-black text-white py-3 rounded-full hover:bg-[#5f6f52] transition">
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="px-6 py-24">
        <div className="max-w-5xl mx-auto text-center">
          <p className="uppercase tracking-[0.3em] text-sm text-[#7d8f69] mb-4">
            About Vorfrued
          </p>

          <h2 className="text-5xl font-bold mb-8">
            Tiny Accessories, Meaningful Memories.
          </h2>

          <p className="text-lg text-gray-600 leading-relaxed">
            Vorfrued creates stylish and personalized initial keychains inspired
            by modern aesthetics and self-expression. Every letter represents
            individuality, memories, and the people you cherish most.
          </p>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-6 py-20 bg-[#f8f5f0]">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-14">What Customers Say</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="bg-white p-8 rounded-[2rem] shadow-lg"
              >
                <p className="text-gray-600 italic mb-6">
                  “The quality is amazing and the design feels so premium. I love my personalized keychain!”
                </p>

                <h4 className="font-semibold text-lg">Happy Customer</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="px-6 py-24">
        <div className="max-w-4xl mx-auto bg-white rounded-[2rem] shadow-xl p-10 text-center">
          <h2 className="text-4xl font-bold mb-4">Stay Connected</h2>

          <p className="text-gray-600 mb-8">
            Subscribe for new arrivals, exclusive collections, and special offers.
          </p>

          <div className="flex flex-col md:flex-row gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-5 py-4 rounded-full border border-gray-300 outline-none"
            />

            <button className="bg-[#5f6f52] text-white px-8 py-4 rounded-full hover:scale-105 transition">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white px-6 py-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <h2 className="text-3xl font-bold">Vorfrued</h2>
            <p className="text-gray-400 mt-2">
              Carry Memories Everywhere.
            </p>
          </div>

          <div className="flex gap-6 text-gray-400 text-sm">
            <a href="#">Instagram</a>
            <a href="#">TikTok</a>
            <a href="#">Pinterest</a>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-6 text-center text-gray-500 text-sm">
          © 2026 Vorfrued. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
