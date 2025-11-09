import Cart from "../models/Cart.js"
import Product from "../models/Product.js"

export const getCart = async (req, res) => {
  try {
    let cart = await Cart.findOne({ user: req.user.userId }).populate({
      path: "items.product",
      populate: { path: "artist" },
    })

    if (!cart) {
      cart = new Cart({ user: req.user.userId, items: [], totalPrice: 0 })
      await cart.save()
    }

    res.json(cart)
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch cart", error: err.message })
  }
}

export const addToCart = async (req, res) => {
  try {
    const { productId, quantity = 1, customizations } = req.body

    const product = await Product.findById(productId)
    if (!product) {
      return res.status(404).json({ message: "Product not found" })
    }

    let cart = await Cart.findOne({ user: req.user.userId })
    if (!cart) {
      cart = new Cart({ user: req.user.userId, items: [], totalPrice: 0 })
    }

    const existingItem = cart.items.find((item) => item.product.toString() === productId)
    if (existingItem) {
      existingItem.quantity += quantity
    } else {
      cart.items.push({
        product: productId,
        quantity,
        customizations: customizations || {},
        price: product.price,
      })
    }

    // Recalculate total
    cart.totalPrice = cart.items.reduce((total, item) => total + item.price * item.quantity, 0)
    await cart.save()

    res.json(cart)
  } catch (err) {
    res.status(500).json({ message: "Failed to add to cart", error: err.message })
  }
}

export const updateCart = async (req, res) => {
  try {
    const { itemId, quantity } = req.body

    const cart = await Cart.findOne({ user: req.user.userId })
    if (!cart) {
      return res.status(404).json({ message: "Cart not found" })
    }

    const item = cart.items.find((item) => item._id.toString() === itemId)
    if (!item) {
      return res.status(404).json({ message: "Item not found in cart" })
    }

    item.quantity = quantity
    if (item.quantity <= 0) {
      cart.items = cart.items.filter((i) => i._id.toString() !== itemId)
    }

    cart.totalPrice = cart.items.reduce((total, item) => total + item.price * item.quantity, 0)
    await cart.save()

    res.json(cart)
  } catch (err) {
    res.status(500).json({ message: "Failed to update cart", error: err.message })
  }
}

export const removeFromCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.userId })
    if (!cart) {
      return res.status(404).json({ message: "Cart not found" })
    }

    cart.items = cart.items.filter((item) => item._id.toString() !== req.params.itemId)
    cart.totalPrice = cart.items.reduce((total, item) => total + item.price * item.quantity, 0)
    await cart.save()

    res.json(cart)
  } catch (err) {
    res.status(500).json({ message: "Failed to remove from cart", error: err.message })
  }
}

export const clearCart = async (req, res) => {
  try {
    await Cart.findOneAndUpdate({ user: req.user.userId }, { items: [], totalPrice: 0 })
    res.json({ message: "Cart cleared" })
  } catch (err) {
    res.status(500).json({ message: "Failed to clear cart", error: err.message })
  }
}
