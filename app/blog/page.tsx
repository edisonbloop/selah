import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

const posts = [
  {
    slug: "the-sum-of-my-parts",
    title: "The Sum of My Parts",
    category: "Pastel thought",
    date: "Sep 2, 2025",
    image: "/images/mind.png",
    excerpt:
      "We are not a single story, a single wound, or a single triumph. We are the accumulation of every quiet moment we have ever lived through.",
  },
  {
    slug: "sons-of-issachar",
    title: "Sons of Issachar",
    category: "Pastel thought",
    date: "Sep 1, 2025",
    image: "/images/nature.png",
    excerpt:
      "There is a kind of wisdom that does not announce itself. It simply knows. It reads the time and moves accordingly, without fanfare.",
  },
  {
    slug: "low-and-behold",
    title: "Low and Behold",
    category: "Pastel thought",
    date: "Dec 2, 2025",
    image: "/images/abstract.png",
    excerpt:
      "To be brought low is not always a punishment. Sometimes it is the posture required to see what was always there — beneath the noise, beneath the rush.",
  },
  {
    slug: "cannibal",
    title: "Cannibal",
    category: "Pastel thought",
    date: "Sep 16, 2025",
    image: "/images/blue.png",
    excerpt:
      "We devour ourselves in the pursuit of becoming. The question is not whether we will transform, but whether we will survive the becoming.",
  },
];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-[#F8F9FA] text-gray-900 font-sans font-medium selection:bg-blue-100 selection:text-blue-900 pb-24">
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
          <Link href="/blog" className="text-gray-900 font-semibold transition-colors">Blog</Link>
          <Link href="https://bit.ly/4cjm2WL" className="hover:text-gray-900 transition-colors">Instagram</Link>
          <Link href="https://bit.ly/3VNG9He" className="hover:text-gray-900 transition-colors">Books</Link>
          <Link href="https://bit.ly/3VNHPAw" className="hover:text-gray-900 transition-colors">Substack</Link>
        </div>

        <Link
          href="/contact"
          className="hidden md:flex items-center gap-2 px-4 py-2 bg-white text-gray-900 rounded-full text-sm shadow-sm hover:shadow-md transition-shadow border border-gray-100"
        >
          Talk to me <ArrowRight className="w-4 h-4 text-gray-400" />
        </Link>
      </nav>

      <main className="max-w-7xl mx-auto px-6 mt-16 md:mt-20">
        {/* Back link */}
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-gray-700 transition-colors mb-10"
        >
          <ArrowLeft className="w-4 h-4" />
          Back home
        </Link>

        {/* Header */}
        <div className="relative mb-16">
          <div className="absolute -top-6 -left-4 w-64 h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-25 animate-pulse" />
          <div className="absolute top-4 right-0 w-64 h-64 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-25 animate-pulse" style={{ animationDelay: "2s" }} />
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50/80 backdrop-blur-sm border border-blue-100/50 text-blue-600 text-[11px] font-bold uppercase tracking-wider mb-6 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500" />
              </span>
              Pastel thoughts
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-gray-900 leading-[1.1] mb-4">
              The Blog
            </h1>
            <p className="text-lg text-gray-500 max-w-xl leading-relaxed">
              A quiet place for words that take their time — poetry, prose, and reflections from the station.
            </p>
          </div>
        </div>

        {/* Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group relative block bg-white p-2 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300"
            >
              <div className="relative h-[260px] md:h-[340px] w-full rounded-[20px] overflow-hidden mb-4">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="px-4 pb-5">
                <p className="text-xs text-blue-500 font-semibold uppercase tracking-wider mb-2">
                  {post.category} · {post.date}
                </p>
                <h2 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {post.title}
                </h2>
                <p className="text-sm text-gray-500 leading-relaxed line-clamp-2">
                  {post.excerpt}
                </p>
                <div className="mt-4 flex items-center gap-1 text-sm font-semibold text-gray-400 group-hover:text-blue-500 transition-colors">
                  Read more <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-24 border-t border-gray-200/60 pt-10 pb-8 px-6 max-w-7xl mx-auto w-full">
        <div className="flex flex-col md:flex-row items-center justify-between text-sm text-gray-400 font-medium">
          <Link href="/" className="flex items-center gap-2 mb-4 md:mb-0">
            <div className="flex items-center justify-center w-7 h-7 rounded-full bg-blue-500 text-white font-bold text-xs">Se</div>
            <span className="font-semibold text-gray-900 uppercase text-sm tracking-tight">SELAH</span>
          </Link>
          <p>© {new Date().getFullYear()} SELAH. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
