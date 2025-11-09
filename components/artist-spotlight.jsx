"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Users } from "lucide-react"

export default function ArtistSpotlight() {
  const [artists, setArtists] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchArtists = async () => {
      try {
        const response = await fetch("/api/artists")
        const data = await response.json()
        setArtists(data.artists || [])
      } catch (error) {
        console.error("Error fetching artists:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchArtists()
  }, [])

  if (loading) {
    return (
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12">Featured Artists</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-gray-200 h-64 rounded-lg animate-pulse" />
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-12">Featured Artists</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {artists.length > 0 ? (
            artists.map((artist) => (
              <Link key={artist._id} href={`/artists/${artist._id}`}>
                <div className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow cursor-pointer overflow-hidden h-full">
                  <div className="relative w-full h-32 bg-gradient-to-r from-primary to-accent">
                    <img
                      src={artist.avatar || "/placeholder.svg?height=200&width=200&query=artist"}
                      alt={artist.name}
                      className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full border-4 border-white object-cover"
                    />
                  </div>
                  <div className="pt-16 p-4 text-center">
                    <h3 className="font-bold text-lg mb-1">{artist.name}</h3>
                    <p className="text-sm text-gray-600 mb-3">{artist.specialty}</p>
                    <div className="flex items-center justify-center gap-4 text-sm text-gray-600 mb-4">
                      <div className="flex items-center gap-1">
                        <Users size={16} />
                        <span>{artist.followers || 0} followers</span>
                      </div>
                    </div>
                    {artist.verified && (
                      <div className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full mb-4">
                        Verified Artist
                      </div>
                    )}
                    <p className="text-sm text-gray-600 line-clamp-2">{artist.bio}</p>
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-gray-600">No artists available yet</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
