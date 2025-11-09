import Order from "../models/Order.js"
import Cart from "../models/Cart.js"

export const createOrder = async (req, res) => {
  try {
    const { shippingAddress, paymentMethod } = req.body

    const cart = await Cart.findOne({ user: req.user.userId }).populate("items.product")
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" })
    }

    const order = new Order({
      user: req.user.userId,
      items: cart.items.map((item) => ({
        product: item.product._id,
        quantity: item.quantity,
        customizations: item.customizations,
        price: item.product.price,
      })),
      totalPrice: cart.totalPrice,
      shippingAddress,
      paymentMethod,
      orderStatus: "pending",
      paymentStatus: "pending",
    })

    await order.save()

    // Clear cart
    cart.items = []
    cart.totalPrice = 0
    await cart.save()

    res.status(201).json(order)
  } catch (err) {
    res.status(500).json({ message: "Failed to create order", error: err.message })
  }
}

export const getOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.userId }).populate("items.product").sort({ createdAt: -1 })

    res.json(orders)
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch orders", error: err.message })
  }
}

export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate({
      path: "items.product",
      populate: { path: "artist" },
    })

    if (!order) {
      return res.status(404).json({ message: "Order not found" })
    }

    res.json(order)
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch order", error: err.message })
  }
}

export const updateOrderStatus = async (req, res) => {
  try {
    const { orderStatus, paymentStatus, trackingNumber } = req.body

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { orderStatus, paymentStatus, trackingNumber, estimatedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) },
      { new: true },
    )

    if (!order) {
      return res.status(404).json({ message: "Order not found" })
    }

    res.json(order)
  } catch (err) {
    res.status(500).json({ message: "Failed to update order", error: err.message })
  }
}

export const cancelOrder = async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(req.params.id, { orderStatus: "cancelled" }, { new: true })

    if (!order) {
      return res.status(404).json({ message: "Order not found" })
    }

    res.json(order)
  } catch (err) {
    res.status(500).json({ message: "Failed to cancel order", error: err.message })
  }
}
