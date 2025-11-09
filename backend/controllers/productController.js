import Product from "../models/Product.js"

export const getProducts = async (req, res) => {
  try {
    const { category, page = 1, limit = 12 } = req.query
    const query = {}

    if (category) {
      query.category = category
    }

    const skip = (page - 1) * limit
    const products = await Product.find(query)
      .populate("artist")
      .skip(skip)
      .limit(Number.parseInt(limit))
      .sort({ createdAt: -1 })

    const total = await Product.countDocuments(query)

    res.json({
      products,
      pagination: {
        page: Number.parseInt(page),
        limit: Number.parseInt(limit),
        total,
        pages: Math.ceil(total / limit),
      },
    })
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch products", error: err.message })
  }
}

export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate("artist")
      .populate({
        path: "reviews",
        populate: { path: "user", select: "name profileImage" },
      })

    if (!product) {
      return res.status(404).json({ message: "Product not found" })
    }

    res.json(product)
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch product", error: err.message })
  }
}

export const createProduct = async (req, res) => {
  try {
    const { name, description, price, category, images, stock, tags, customizationOptions } = req.body

    const product = new Product({
      name,
      description,
      price,
      category,
      images,
      stock,
      tags,
      customizationOptions,
      artist: req.user.userId,
    })

    await product.save()
    res.status(201).json(product)
  } catch (err) {
    res.status(500).json({ message: "Failed to create product", error: err.message })
  }
}

export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true })

    if (!product) {
      return res.status(404).json({ message: "Product not found" })
    }

    res.json(product)
  } catch (err) {
    res.status(500).json({ message: "Failed to update product", error: err.message })
  }
}

export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id)

    if (!product) {
      return res.status(404).json({ message: "Product not found" })
    }

    res.json({ message: "Product deleted successfully" })
  } catch (err) {
    res.status(500).json({ message: "Failed to delete product", error: err.message })
  }
}
