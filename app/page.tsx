import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Layers, Calendar, Navigation } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F8F9FA] text-gray-900 font-sans font-medium selection:bg-blue-100 selection:text-blue-900 pb-20">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-500 text-white font-bold text-sm">
            Se
          </div>
          <span className="font-semibold tracking-tight uppercase text-sm">
            SELAH
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm text-gray-500">
          <Link href="/blog" className="hover:text-gray-900 transition-colors">Blog</Link>
          <Link href="https://bit.ly/4cjm2WL" className="hover:text-gray-900 transition-colors">Instagram</Link>
          <Link href="/books" className="hover:text-gray-900 transition-colors">Books</Link>
          <Link href="https://bit.ly/3VNHPAw" className="hover:text-gray-900 transition-colors">Substack</Link>
        </div>

        <Link
          href="/contact"
          className="hidden md:flex items-center gap-2 px-4 py-2 bg-white text-gray-900 rounded-full text-sm shadow-sm hover:shadow-md transition-shadow border border-gray-100"
        >
          Talk to me <ArrowRight className="w-4 h-4 text-gray-400" />
        </Link>
      </nav>

      <main className="max-w-7xl mx-auto px-6 mt-16 md:mt-24">
        {/* Header Section */}
        <div className="relative flex flex-col md:flex-row items-center gap-12 md:gap-16">
          {/* Background glow effects */}
          <div className="absolute top-10 -left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
          <div className="absolute top-0 right-10 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" style={{ animationDelay: '2s' }}></div>

          {/* Left: Text */}
          <div className="relative z-10 flex-1 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50/80 backdrop-blur-sm border border-blue-100/50 text-blue-600 text-[11px] font-bold uppercase tracking-wider mb-8 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              A quiet station for your train of thoughts
            </div>

            <h1 className="text-5xl md:text-[72px] font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 leading-[1.05] mb-8 pb-2">
              Walking through <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-emerald-500">your mind</span> doesn&apos;t have to be overwhelming.
            </h1>

            <p className="text-lg md:text-xl text-gray-500/90 leading-relaxed font-medium mb-10 max-w-xl">
              Selah is a quiet station for your train of thoughts — from poetry and prose to reflective books — so you can turn noise into a peaceful mind.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/blog"
                className="group flex items-center gap-2 px-6 py-3.5 bg-gray-900 text-white rounded-xl text-sm font-semibold shadow-lg shadow-gray-900/20 hover:shadow-xl hover:shadow-gray-900/30 hover:-translate-y-0.5 transition-all duration-300"
              >
                Read the blog <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/books"
                className="group flex items-center gap-2 px-6 py-3.5 bg-white text-gray-700 rounded-xl text-sm font-semibold shadow-sm hover:shadow-md border border-gray-200/80 hover:-translate-y-0.5 transition-all duration-300"
              >
                Browse books <ArrowRight className="w-4 h-4 text-gray-400 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Right: Photo */}
          <div className="relative z-10 flex-shrink-0 w-full md:w-auto flex justify-center md:justify-end">
            {/* Outer glow ring */}
            <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-blue-400/30 via-emerald-300/20 to-pink-300/20 blur-2xl scale-110 animate-pulse" />

            {/* Decorative blob behind */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 rounded-full bg-gradient-to-br from-blue-100 to-emerald-100 blur-xl opacity-70" />

            {/* Main photo frame */}
            <div className="relative w-[300px] md:w-[360px] lg:w-[400px]">
              {/* Thin border ring */}
              <div className="absolute -inset-1.5 rounded-[2rem] bg-gradient-to-br from-blue-300/60 via-white/40 to-emerald-300/60 p-px">
                <div className="w-full h-full rounded-[2rem] bg-white/10" />
              </div>

              {/* Photo */}
              <div className="relative rounded-[1.75rem] overflow-hidden shadow-[0_32px_80px_rgb(0,0,0,0.14)] aspect-[3/4]">
                <Image
                  src="/peggy.jpeg"
                  alt="Selah — Peggy, writer and poet"
                  fill
                  className="object-cover object-top scale-[1.04] origin-top"
                  priority
                />
                {/* Subtle bottom fade */}
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/20 to-transparent" />
                {/* Watermark cover — bottom-right corner */}
                <div className="absolute bottom-0 right-0 w-16 h-16 bg-gradient-to-tl from-gray-200/80 to-transparent rounded-tl-3xl" />
              </div>

              {/* Floating writer badge */}
              <div className="absolute -bottom-5 -left-5 flex items-center gap-2.5 bg-white rounded-2xl px-4 py-3 shadow-[0_8px_30px_rgb(0,0,0,0.10)] border border-gray-100/80">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-500 text-white font-bold text-xs flex-shrink-0">
                  Se
                </div>
                <div>
                  <p className="text-[11px] font-bold text-gray-900 leading-none mb-0.5">SELAH</p>
                  <p className="text-[10px] text-gray-400 font-medium leading-none">Writer & Poet</p>
                </div>
              </div>


            </div>
          </div>
        </div>

        {/* Bento Grid Section */}
        <div className="mt-24 md:mt-32">
          <h2 className="text-xl md:text-2xl font-bold mb-8 text-gray-900">A quiet station for my train of thoughts</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card 1 */}
            <Link href="/blog/the-sum-of-my-parts" className="group relative block bg-white p-2 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300">
              <div className="relative h-[250px] md:h-[320px] w-full rounded-[20px] overflow-hidden mb-4">
                <Image
                  src="/images/mind.png"
                  alt="The Sum of My Parts"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
              <div className="px-4 pb-4">
                <h3 className="text-lg font-bold text-gray-900 mb-1">The Sum of My Parts</h3>
                <p className="text-sm text-gray-500">Pastel thought · Sep 2</p>
              </div>
            </Link>

            {/* Card 2 */}
            <Link href="/blog/sons-of-issachar" className="group relative block bg-white p-2 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300">
              <div className="relative h-[250px] md:h-[320px] w-full rounded-[20px] overflow-hidden mb-4">
                <Image
                  src="/images/nature.png"
                  alt="Sons of Issachar"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
              <div className="px-4 pb-4">
                <h3 className="text-lg font-bold text-gray-900 mb-1">Sons of Issachar</h3>
                <p className="text-sm text-gray-500">Pastel thought · Sep 1</p>
              </div>
            </Link>

            {/* Card 3 */}
            <Link href="/blog/low-and-behold" className="group relative block bg-white p-2 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300">
              <div className="relative h-[250px] md:h-[320px] w-full rounded-[20px] overflow-hidden mb-4">
                <Image
                  src="/images/abstract.png"
                  alt="Low and Behold"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
              <div className="px-4 pb-4">
                <h3 className="text-lg font-bold text-gray-900 mb-1">Low and Behold</h3>
                <p className="text-sm text-gray-500">Pastel thought · Dec 2</p>
              </div>
            </Link>

            {/* Card 4 */}
            <Link href="/blog/cannibal" className="group relative block bg-white p-2 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300">
              <div className="relative h-[250px] md:h-[320px] w-full rounded-[20px] overflow-hidden mb-4">
                <Image
                  src="/images/blue.png"
                  alt="Cannibal"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
              <div className="px-4 pb-4">
                <h3 className="text-lg font-bold text-gray-900 mb-1">Cannibal</h3>
                <p className="text-sm text-gray-500">Pastel thought · Sep 16</p>
              </div>
            </Link>
          </div>
        </div>

        {/* Books By SELAH Section */}
        <div className="mt-24 md:mt-32">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900">Books by SELAH</h2>
            <Link href="/books" className="text-blue-500 font-semibold text-sm hover:text-blue-600 flex items-center gap-1 transition-colors">
              View all
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 lg:gap-8">
            {/* Book 1 */}
            <Link href="/books" className="group">
              <div className="relative aspect-[3/4] w-full rounded-[20px] overflow-hidden mb-5 shadow-sm group-hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300">
                <Image src="/images/cover_magdalene.png" alt="Magdalene" fill className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out" />
              </div>
              <h3 className="font-bold text-lg text-gray-900 mb-1">Magdalene</h3>
              <div className="flex items-center gap-2 mt-2">
                <span className="font-bold text-[13px] text-emerald-600 bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded-full uppercase tracking-wide">FREE</span>
              </div>
            </Link>

            {/* Book 2 */}
            <Link href="/books" className="group">
              <div className="relative aspect-[3/4] w-full rounded-[20px] overflow-hidden mb-5 shadow-sm group-hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300">
                <Image src="/images/cover_monarch.png" alt="Monarch Butterflies Over My Head" fill className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out" />
              </div>
              <h3 className="font-bold text-lg text-gray-900 mb-1 leading-snug">Monarch Butterflies Over My Head</h3>
              <div className="flex items-center gap-2.5 mt-2">
                <span className="font-bold text-gray-900 text-[15px]">GH¢ 50</span>
                <span className="text-gray-400 font-medium text-[13px] line-through">GH¢ 100</span>
              </div>
            </Link>

            {/* Book 3 */}
            <Link href="/books" className="group">
              <div className="relative aspect-[3/4] w-full rounded-[20px] overflow-hidden mb-5 shadow-sm group-hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300">
                <Image src="/images/cover_bluesun.png" alt="Portrait of a Blue Sun" fill className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out" />
              </div>
              <h3 className="font-bold text-lg text-gray-900 mb-1 leading-snug">Portrait of a Blue Sun</h3>
              <div className="flex items-center gap-2.5 mt-2">
                <span className="font-bold text-gray-900 text-[15px]">GH¢ 50</span>
                <span className="text-gray-400 font-medium text-[13px] line-through">GH¢ 100</span>
              </div>
            </Link>
          </div>
        </div>

        {/* Features / Services Section */}
        <div className="mt-24 md:mt-32 grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-center w-8 h-8 rounded bg-blue-50 text-blue-600">
              <BookOpen className="w-5 h-5" />
            </div>
            <h4 className="text-base font-bold text-gray-900">Deep poetry &amp; prose</h4>
            <p className="text-sm text-gray-500 leading-relaxed">
              From &quot;Where do I start?&quot; to deep introspection, we break the journey into vivid words so you always find resonance and peace.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-center w-8 h-8 rounded bg-blue-50 text-blue-600">
              <Layers className="w-5 h-5" />
            </div>
            <h4 className="text-base font-bold text-gray-900">Published books</h4>
            <p className="text-sm text-gray-500 leading-relaxed">
              Explore printed collections of my best thoughts. Beautiful books exploring ideas, stories, and emotions in a pastel-colored world.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-center w-8 h-8 rounded bg-blue-50 text-blue-600">
              <Navigation className="w-5 h-5" />
            </div>
            <h4 className="text-base font-bold text-gray-900">Community &amp; updates</h4>
            <p className="text-sm text-gray-500 leading-relaxed">
              Join the growing community on Substack. We stay beside you — sharing new posts, videos, and musings — so you feel supported, not isolated.
            </p>
          </div>
        </div>

        {/* Banner Section */}
        <div className="mt-24 md:mt-32 relative w-full rounded-[32px] overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="/images/banner.png"
              alt="Banner background"
              fill
              className="object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-gray-900/60 mix-blend-multiply"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-[#031F33]/80 to-transparent"></div>
          </div>

          <div className="relative z-10 p-10 md:p-20 flex flex-col items-start justify-center min-h-[400px]">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 max-w-xl leading-[1.1]">
              Turn &quot;one day&quot; into <br />
              <span className="text-emerald-400 font-serif italic text-5xl md:text-7xl">peace of mind.</span>
            </h2>

            <p className="text-gray-200 text-lg md:text-xl font-medium max-w-sm mb-10 leading-relaxed">
              Read my latest book or join the Substack community to explore what you can feel, how long it could last, and the smartest way to understand yourself.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="https://bit.ly/3VNG9He"
                className="flex items-center gap-2 px-6 py-3.5 bg-white/10 backdrop-blur-md text-white rounded-xl text-sm font-semibold hover:bg-white/20 transition-colors border border-white/10"
              >
                Get my books <Calendar className="w-4 h-4 text-white/70" />
              </Link>
              <Link
                href="https://bit.ly/3VNHPAw"
                className="flex items-center gap-2 px-6 py-3.5 bg-white/10 backdrop-blur-md text-white rounded-xl text-sm font-semibold hover:bg-white/20 transition-colors border border-white/10"
              >
                Join Substack <ArrowRight className="w-4 h-4 text-white/70" />
              </Link>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-32 border-t border-gray-200/60 pt-16 pb-8 px-6 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-500 text-white font-bold text-sm">
                Se
              </div>
              <span className="font-semibold tracking-tight uppercase text-sm">
                SELAH
              </span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed max-w-sm">
              A quiet station for your train of thoughts — from poetry and prose to reflective books — so you can turn noise into a peaceful mind.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-4 text-sm uppercase tracking-wide">Resources</h4>
            <ul className="flex flex-col gap-3 text-sm text-gray-500 font-medium tracking-tight">
              <li><Link href="/blog" className="hover:text-blue-500 transition-colors">Blog</Link></li>
              <li><Link href="/books" className="hover:text-blue-500 transition-colors">Books</Link></li>
              <li><Link href="https://bit.ly/3VNHPAw" className="hover:text-blue-500 transition-colors">Substack</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-4 text-sm uppercase tracking-wide">Connect</h4>
            <ul className="flex flex-col gap-3 text-sm text-gray-500 font-medium tracking-tight">
              <li><Link href="https://bit.ly/4cjm2WL" className="hover:text-blue-500 transition-colors">Instagram</Link></li>
              <li><Link href="/contact" className="hover:text-blue-500 transition-colors">Talk to me</Link></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-gray-100/60 text-sm text-gray-400 font-medium">
          <p>© {new Date().getFullYear()} SELAH. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="#" className="hover:text-gray-600 transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-gray-600 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
