import mongoose from "mongoose"

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    category: {
      type: String,
      enum: ["personalized-gifts", "custom-art", "mugs", "frames", "apparel", "home-decor", "accessories"],
      required: true,
    },
    images: [String],
    artist: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Artist",
      required: true,
    },
    stock: {
      type: Number,
      required: true,
      default: 0,
    },
    tags: [String],
    customizationOptions: [
      {
        name: String,
        type: String, // 'color', 'size', 'text', 'image'
        choices: [String],
      },
    ],
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    reviewCount: {
      type: Number,
      default: 0,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true },
)

export default mongoose.model("Product", productSchema)
