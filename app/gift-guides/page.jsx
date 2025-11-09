"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export default function GiftGuidesPage() {
  const [guides, setGuides] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchGuides = async () => {
      try {
        const response = await fetch("/api/gift-guides")
        const data = await response.json()
        setGuides(data.guides || [])
      } catch (error) {
        console.error("Error fetching guides:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchGuides()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl text-gray-600">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-4">Gift Guides</h1>
        <p className="text-gray-600 mb-12">Find the perfect personalized gift for every occasion</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {guides.length > 0 ? (
            guides.map((guide) => (
              <Link key={guide._id} href={`/gift-guides/${guide._id}`}>
                <div className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow cursor-pointer overflow-hidden h-full flex flex-col">
                  <div className="relative w-full h-64 bg-gradient-to-r from-primary to-accent">
                    <img
                      src={guide.image || "/placeholder.svg?height=300&width=400&query=gift+guide"}
                      alt={guide.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h2 className="text-2xl font-bold mb-2">{guide.title}</h2>
                      <p className="text-gray-600 mb-4 line-clamp-3">{guide.description}</p>
                    </div>
                    <div className="flex items-center gap-2 text-primary font-semibold">
                      View Guide <ArrowRight size={18} />
                    </div>
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-gray-600 text-lg">No gift guides available yet</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
