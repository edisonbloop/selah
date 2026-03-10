import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ShoppingBag } from "lucide-react";

const books = [
  {
    title: "Magdalene",
    cover: "/images/cover_magdalene.png",
    price: null,
    priceLabel: "FREE",
    tag: "Poetry",
    description:
      "A journey through wounds and wonder. Magdalene explores identity, devotion, and the quiet strength that lives in surrender.",
    buyUrl: "https://selar.com/m/peggy-kere-osman1",
  },
  {
    title: "Monarch Butterflies Over My Head",
    cover: "/images/cover_monarch.png",
    price: "GH¢ 50",
    originalPrice: "GH¢ 100",
    tag: "Prose & Poetry",
    description:
      "A collection of poems and prose that trace the metamorphosis of the inner life — from cocoon darkness into soaring colour.",
    buyUrl: "https://selar.com/m/peggy-kere-osman1",
  },
  {
    title: "Portrait of a Blue Sun",
    cover: "/images/cover_bluesun.png",
    price: "GH¢ 50",
    originalPrice: "GH¢ 100",
    tag: "Prose & Poetry",
    description:
      "Portraits painted in words. This book captures the strange and beautiful light of days we almost missed — tender, honest, and alive.",
    buyUrl: "https://selar.com/m/peggy-kere-osman1",
  },
];

export default function BooksPage() {
  return (
    <div className="min-h-screen bg-[#F8F9FA] text-gray-900 font-sans font-medium selection:bg-blue-100 selection:text-blue-900 pb-24">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-500 text-white font-bold text-sm">
            Se
          </div>
          <span className="font-semibold tracking-tight uppercase text-sm">SELAH</span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm text-gray-500">
          <Link href="/blog" className="hover:text-gray-900 transition-colors">Blog</Link>
          <Link href="https://bit.ly/4cjm2WL" className="hover:text-gray-900 transition-colors">Instagram</Link>
          <Link href="/books" className="text-gray-900 font-semibold transition-colors">Books</Link>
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
          <div className="absolute -top-6 -left-4 w-64 h-64 bg-emerald-100 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse" />
          <div className="absolute top-4 right-0 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse" style={{ animationDelay: "2s" }} />
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50/80 backdrop-blur-sm border border-emerald-100/50 text-emerald-600 text-[11px] font-bold uppercase tracking-wider mb-6 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              Published works
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-gray-900 leading-[1.1] mb-4">
              Books by SELAH
            </h1>
            <p className="text-lg text-gray-500 max-w-xl leading-relaxed">
              Collections of poetry, prose, and reflections — each one an invitation to sit with yourself a little longer.
            </p>
          </div>
        </div>

        {/* Books Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {books.map((book) => (
            <div key={book.title} className="group flex flex-col">
              {/* Cover */}
              <div className="relative aspect-[3/4] w-full rounded-[24px] overflow-hidden mb-6 shadow-sm group-hover:shadow-[0_16px_40px_rgb(0,0,0,0.10)] transition-all duration-500">
                <Image
                  src={book.cover}
                  alt={book.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[11px] font-bold uppercase tracking-wider text-gray-700 shadow-sm">
                    {book.tag}
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="flex flex-col flex-1">
                <h2 className="text-xl font-bold text-gray-900 mb-2 leading-snug">{book.title}</h2>
                <p className="text-sm text-gray-500 leading-relaxed mb-5 flex-1">{book.description}</p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    {book.priceLabel ? (
                      <span className="font-bold text-[13px] text-emerald-600 bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded-full uppercase tracking-wide">
                        {book.priceLabel}
                      </span>
                    ) : (
                      <>
                        <span className="font-bold text-gray-900 text-[15px]">{book.price}</span>
                        {book.originalPrice && (
                          <span className="text-gray-400 font-medium text-[13px] line-through">{book.originalPrice}</span>
                        )}
                      </>
                    )}
                  </div>

                  <Link
                    href={book.buyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-4 py-2 bg-gray-900 text-white rounded-xl text-sm font-semibold shadow-md shadow-gray-900/15 hover:shadow-lg hover:shadow-gray-900/25 hover:-translate-y-0.5 transition-all duration-300"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    Get book
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* All books CTA */}
        <div className="mt-16 flex items-center justify-center">
          <Link
            href="https://selar.com/m/peggy-kere-osman1"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-gray-700 rounded-xl text-sm font-semibold shadow-sm hover:shadow-md border border-gray-200/80 hover:-translate-y-0.5 transition-all duration-300"
          >
            View all on Selar <ArrowRight className="w-4 h-4 text-gray-400" />
          </Link>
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
