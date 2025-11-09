import User from "../models/User.js"
import Artist from "../models/Artist.js"
import jwt from "jsonwebtoken"

const generateToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET || "your_jwt_secret_key_change_this_in_production", {
    expiresIn: "7d",
  })
}

export const signup = async (req, res) => {
  try {
    const { name, email, password, role = "customer" } = req.body

    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return res.status(400).json({ message: "Email already registered" })
    }

    const user = new User({ name, email, password, role })
    await user.save()

    // If artist, create artist profile
    if (role === "artist") {
      const artist = new Artist({
        user: user._id,
        bio: "",
        specialties: [],
      })
      await artist.save()
    }

    const token = generateToken(user._id)
    res.status(201).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    })
  } catch (err) {
    res.status(500).json({ message: "Signup failed", error: err.message })
  }
}

export const login = async (req, res) => {
  try {
    const { email, password } = req.body

    const user = await User.findOne({ email })
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" })
    }

    const isValidPassword = await user.comparePassword(password)
    if (!isValidPassword) {
      return res.status(401).json({ message: "Invalid credentials" })
    }

    const token = generateToken(user._id)
    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    })
  } catch (err) {
    res.status(500).json({ message: "Login failed", error: err.message })
  }
}

export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select("-password")
    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }
    res.json(user)
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch profile", error: err.message })
  }
}

export const updateProfile = async (req, res) => {
  try {
    const { name, bio, phone, addresses, notificationPreferences } = req.body

    const user = await User.findByIdAndUpdate(
      req.user.userId,
      { name, bio, phone, addresses, notificationPreferences },
      { new: true },
    ).select("-password")

    res.json(user)
  } catch (err) {
    res.status(500).json({ message: "Failed to update profile", error: err.message })
  }
}
