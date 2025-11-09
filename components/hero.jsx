"use client"

import Link from "next/link"

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-primary to-accent text-white py-20 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-5xl font-bold mb-4 text-balance">Discover Unique Personalized Gifts</h1>
        <p className="text-xl mb-8 text-white/90 text-balance">
          Connect with talented artists and find the perfect custom gift for every occasion
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            href="/search"
            className="px-8 py-3 bg-white text-primary font-semibold rounded-lg hover:bg-gray-100 transition-colors"
          >
            Shop Now
          </Link>
          <Link
            href="/gift-guides"
            className="px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-colors"
          >
            View Gift Guides
          </Link>
        </div>
      </div>
    </section>
  )
}
