"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import { Users, Star, Heart, ExternalLink } from "lucide-react"

export default function ArtistProfilePage() {
  const params = useParams()
  const [artist, setArtist] = useState(null)
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchArtistData = async () => {
      try {
        const [artistRes, productsRes] = await Promise.all([
          fetch(`/api/artists/${params.id}`),
          fetch(`/api/artists/${params.id}/products`),
        ])

        const artistData = await artistRes.json()
        const productsData = await productsRes.json()

        setArtist(artistData.artist)
        setProducts(productsData.products || [])
      } catch (error) {
        console.error("Error fetching artist:", error)
      } finally {
        setLoading(false)
      }
    }

    if (params.id) {
      fetchArtistData()
    }
  }, [params.id])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl text-gray-600">Loading...</div>
      </div>
    )
  }

  if (!artist) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl text-gray-600">Artist not found</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Artist Header */}
      <div className="bg-gradient-to-r from-primary to-accent text-white py-12 px-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-8 items-center md:items-start">
          <img
            src={artist.avatar || "/placeholder.svg?height=200&width=200&query=artist"}
            alt={artist.name}
            className="w-40 h-40 rounded-full border-4 border-white"
          />
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-4xl font-bold mb-2">{artist.name}</h1>
            <p className="text-lg mb-4">{artist.specialty}</p>
            <p className="text-white/90 mb-6 line-clamp-3">{artist.bio}</p>
            <div className="flex flex-col md:flex-row gap-4 items-center md:items-start">
              <div className="flex items-center gap-2">
                <Users size={20} />
                <span className="font-semibold">{artist.followers || 0} Followers</span>
              </div>
              {artist.verified && (
                <div className="px-4 py-2 bg-blue-600 rounded-full font-semibold">Verified Artist</div>
              )}
            </div>
            {artist.socialLinks && Object.keys(artist.socialLinks).length > 0 && (
              <div className="flex gap-4 mt-6">
                {Object.entries(artist.socialLinks).map(([platform, link]) => (
                  <a
                    key={platform}
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors"
                  >
                    {platform}
                    <ExternalLink size={16} />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Artist Products */}
      <div className="max-w-6xl mx-auto py-12 px-4">
        <h2 className="text-3xl font-bold mb-8">Featured Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.length > 0 ? (
            products.map((product) => (
              <Link key={product._id} href={`/product/${product._id}`}>
                <div className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow cursor-pointer h-full">
                  <div className="relative w-full h-48 bg-gray-200 rounded-t-lg overflow-hidden">
                    <img
                      src={product.image || "/placeholder.svg?height=200&width=200&query=product"}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                    <button className="absolute top-3 right-3 bg-white p-2 rounded-full hover:bg-gray-100">
                      <Heart size={18} className="text-gray-600" />
                    </button>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 truncate">{product.name}</h3>
                    <p className="text-sm text-gray-600 mb-2">{product.category}</p>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={14}
                            className={
                              i < Math.floor(product.rating || 4) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                            }
                          />
                        ))}
                      </div>
                      <span className="text-xs text-gray-600">({product.reviews || 0})</span>
                    </div>
                    <span className="text-lg font-bold text-primary">${product.price}</span>
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-gray-600">No products yet</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
