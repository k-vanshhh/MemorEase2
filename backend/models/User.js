import mongoose from "mongoose"
import bcryptjs from "bcryptjs"

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
    },
    profileImage: {
      type: String,
      default: null,
    },
    bio: {
      type: String,
      default: "",
    },
    phone: {
      type: String,
      default: "",
    },
    addresses: [
      {
        street: String,
        city: String,
        state: String,
        zipCode: String,
        country: String,
        isDefault: Boolean,
      },
    ],
    notificationPreferences: {
      email: { type: Boolean, default: true },
      orderUpdates: { type: Boolean, default: true },
      newProducts: { type: Boolean, default: true },
    },
    role: {
      type: String,
      enum: ["customer", "artist", "admin"],
      default: "customer",
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true },
)

// Hash password before saving
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next()
  try {
    const hashedPassword = await bcryptjs.hash(this.password, 10)
    this.password = hashedPassword
    next()
  } catch (err) {
    next(err)
  }
})

// Method to compare passwords
userSchema.methods.comparePassword = async function (inputPassword) {
  return bcryptjs.compare(inputPassword, this.password)
}

export default mongoose.model("User", userSchema)
