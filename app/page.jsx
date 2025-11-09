"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Search, ShoppingCart, Menu, X } from "lucide-react"
import Hero from "@/components/hero"
import ProductGrid from "@/components/product-grid"
import ArtistSpotlight from "@/components/artist-spotlight"
import Footer from "@/components/footer"

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [user, setUser] = useState(null)

  useEffect(() => {
    const token = localStorage.getItem("token")
    const userData = localStorage.getItem("user")
    if (token && userData) {
      setUser(JSON.parse(userData))
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    setUser(null)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <nav className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-primary">
            MemorEase
          </Link>

          {/* Mobile menu button */}
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/search" className="flex items-center gap-2 text-gray-600 hover:text-primary">
              <Search size={20} />
            </Link>
            <Link href="/cart" className="flex items-center gap-2 text-gray-600 hover:text-primary">
              <ShoppingCart size={20} />
            </Link>
            <Link href="/gift-guides" className="text-gray-600 hover:text-primary">
              Gift Guides
            </Link>
            {user ? (
              <div className="flex items-center gap-4">
                <Link href="/profile" className="text-gray-600 hover:text-primary">
                  {user.name}
                </Link>
                <button onClick={handleLogout} className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600">
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex gap-2">
                <Link
                  href="/auth/login"
                  className="px-4 py-2 border border-primary text-primary rounded-lg hover:bg-primary hover:text-white"
                >
                  Login
                </Link>
                <Link href="/auth/signup" className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90">
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </nav>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 p-4 space-y-4">
            <Link href="/search" className="block text-gray-600 hover:text-primary">
              Search
            </Link>
            <Link href="/cart" className="block text-gray-600 hover:text-primary">
              Cart
            </Link>
            <Link href="/gift-guides" className="block text-gray-600 hover:text-primary">
              Gift Guides
            </Link>
            {user ? (
              <div className="space-y-2">
                <Link href="/profile" className="block text-gray-600 hover:text-primary">
                  {user.name}
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                <Link
                  href="/auth/login"
                  className="block px-4 py-2 border border-primary text-primary rounded-lg hover:bg-primary hover:text-white text-center"
                >
                  Login
                </Link>
                <Link
                  href="/auth/signup"
                  className="block px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 text-center"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        )}
      </header>

      <main>
        <Hero />
        <ProductGrid />
        <ArtistSpotlight />
      </main>

      <Footer />
    </div>
  )
}
