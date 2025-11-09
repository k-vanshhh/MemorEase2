import express from "express"
import { createOrder, getOrders, getOrderById, updateOrderStatus, cancelOrder } from "../controllers/orderController.js"
import { authMiddleware } from "../middleware/authMiddleware.js"

const router = express.Router()

router.post("/", authMiddleware, createOrder)
router.get("/", authMiddleware, getOrders)
router.get("/:id", authMiddleware, getOrderById)
router.put("/:id", authMiddleware, updateOrderStatus)
router.post("/:id/cancel", authMiddleware, cancelOrder)

export default router
