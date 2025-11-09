import express from "express"
import { searchProducts, searchArtists } from "../controllers/searchController.js"

const router = express.Router()

router.get("/products", searchProducts)
router.get("/artists", searchArtists)

export default router
