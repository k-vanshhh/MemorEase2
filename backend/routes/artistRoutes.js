import express from "express"
import { getArtists, getArtistById, updateArtistProfile, followArtist } from "../controllers/artistController.js"
import { authMiddleware } from "../middleware/authMiddleware.js"

const router = express.Router()

router.get("/", getArtists)
router.get("/:id", getArtistById)
router.put("/:id", authMiddleware, updateArtistProfile)
router.post("/:id/follow", authMiddleware, followArtist)

export default router
