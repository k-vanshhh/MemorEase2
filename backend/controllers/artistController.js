import Artist from "../models/Artist.js"
import Product from "../models/Product.js"

export const getArtists = async (req, res) => {
  try {
    const { page = 1, limit = 12 } = req.query
    const skip = (page - 1) * limit

    const artists = await Artist.find().populate("user", "name email").skip(skip).limit(Number.parseInt(limit))

    const total = await Artist.countDocuments()

    res.json({
      artists,
      pagination: {
        page: Number.parseInt(page),
        limit: Number.parseInt(limit),
        total,
        pages: Math.ceil(total / limit),
      },
    })
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch artists", error: err.message })
  }
}

export const getArtistById = async (req, res) => {
  try {
    const artist = await Artist.findById(req.params.id).populate("user", "name email")

    if (!artist) {
      return res.status(404).json({ message: "Artist not found" })
    }

    const products = await Product.find({ artist: artist._id })

    res.json({ artist, products })
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch artist", error: err.message })
  }
}

export const updateArtistProfile = async (req, res) => {
  try {
    const { bio, specialties, socialLinks, profileImage, coverImage } = req.body

    const artist = await Artist.findByIdAndUpdate(
      req.params.id,
      { bio, specialties, socialLinks, profileImage, coverImage },
      { new: true },
    ).populate("user")

    if (!artist) {
      return res.status(404).json({ message: "Artist not found" })
    }

    res.json(artist)
  } catch (err) {
    res.status(500).json({ message: "Failed to update artist profile", error: err.message })
  }
}

export const followArtist = async (req, res) => {
  try {
    const artist = await Artist.findByIdAndUpdate(req.params.id, { $inc: { followers: 1 } }, { new: true })

    res.json(artist)
  } catch (err) {
    res.status(500).json({ message: "Failed to follow artist", error: err.message })
  }
}
