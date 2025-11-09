import mongoose from "mongoose"

const giftGuideSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    occasion: {
      type: String,
      enum: ["birthday", "anniversary", "wedding", "graduation", "holidays", "corporate", "custom"],
      required: true,
    },
    products: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
      },
    ],
    coverImage: String,
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true },
)

export default mongoose.model("GiftGuide", giftGuideSchema)
