import jwt from "jsonwebtoken"

export const authMiddleware = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1]

    if (!token) {
      return res.status(401).json({ message: "No token provided" })
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || "your_jwt_secret_key_change_this_in_production")
    req.user = decoded
    next()
  } catch (err) {
    res.status(401).json({ message: "Invalid or expired token" })
  }
}

export const optionalAuth = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1]
    if (token) {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || "your_jwt_secret_key_change_this_in_production")
      req.user = decoded
    }
  } catch (err) {
    // Token is optional, so we don't fail
  }
  next()
}
