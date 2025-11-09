import express from "express"
import { getCart, addToCart, updateCart, removeFromCart, clearCart } from "../controllers/cartController.js"
import { authMiddleware } from "../middleware/authMiddleware.js"

const router = express.Router()

router.get("/", authMiddleware, getCart)
router.post("/add", authMiddleware, addToCart)
router.put("/:itemId", authMiddleware, updateCart)
router.delete("/:itemId", authMiddleware, removeFromCart)
router.post("/clear", authMiddleware, clearCart)

export default router
