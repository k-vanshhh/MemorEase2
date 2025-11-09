import Review from "../models/Review.js"
import Product from "../models/Product.js"

export const createReview = async (req, res) => {
  try {
    const { productId, rating, title, comment } = req.body

    const product = await Product.findById(productId)
    if (!product) {
      return res.status(404).json({ message: "Product not found" })
    }

    const review = new Review({
      product: productId,
      user: req.user.userId,
      rating,
      title,
      comment,
    })

    await review.save()

    // Update product rating
    const reviews = await Review.find({ product: productId })
    const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
    await Product.findByIdAndUpdate(productId, {
      rating: avgRating,
      reviewCount: reviews.length,
    })

    res.status(201).json(review)
  } catch (err) {
    res.status(500).json({ message: "Failed to create review", error: err.message })
  }
}

export const getProductReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ product: req.params.productId })
      .populate("user", "name profileImage")
      .sort({ createdAt: -1 })

    res.json(reviews)
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch reviews", error: err.message })
  }
}

export const updateReview = async (req, res) => {
  try {
    const { rating, title, comment } = req.body

    const review = await Review.findByIdAndUpdate(req.params.id, { rating, title, comment }, { new: true })

    if (!review) {
      return res.status(404).json({ message: "Review not found" })
    }

    res.json(review)
  } catch (err) {
    res.status(500).json({ message: "Failed to update review", error: err.message })
  }
}

export const deleteReview = async (req, res) => {
  try {
    const review = await Review.findByIdAndDelete(req.params.id)

    if (!review) {
      return res.status(404).json({ message: "Review not found" })
    }

    res.json({ message: "Review deleted" })
  } catch (err) {
    res.status(500).json({ message: "Failed to delete review", error: err.message })
  }
}
