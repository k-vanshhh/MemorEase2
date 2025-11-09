import Product from "../models/Product.js"
import Artist from "../models/Artist.js"

export const searchProducts = async (req, res) => {
  try {
    const { q, category, minPrice, maxPrice, sortBy = "relevance" } = req.query

    const query = {}

    if (q) {
      query.$or = [
        { name: { $regex: q, $options: "i" } },
        { description: { $regex: q, $options: "i" } },
        { tags: { $in: [new RegExp(q, "i")] } },
      ]
    }

    if (category) {
      query.category = category
    }

    if (minPrice || maxPrice) {
      query.price = {}
      if (minPrice) query.price.$gte = Number.parseFloat(minPrice)
      if (maxPrice) query.price.$lte = Number.parseFloat(maxPrice)
    }

    const sortQuery = {}
    if (sortBy === "price-low") sortQuery.price = 1
    if (sortBy === "price-high") sortQuery.price = -1
    if (sortBy === "rating") sortQuery.rating = -1
    if (sortBy === "newest") sortQuery.createdAt = -1

    const products = await Product.find(query).populate("artist").sort(sortQuery).limit(50)

    res.json(products)
  } catch (err) {
    res.status(500).json({ message: "Search failed", error: err.message })
  }
}

export const searchArtists = async (req, res) => {
  try {
    const { q } = req.query

    const query = {}
    if (q) {
      query.$or = [{ bio: { $regex: q, $options: "i" } }, { specialties: { $in: [new RegExp(q, "i")] } }]
    }

    const artists = await Artist.find(query).populate("user", "name email").limit(50)

    res.json(artists)
  } catch (err) {
    res.status(500).json({ message: "Artist search failed", error: err.message })
  }
}
