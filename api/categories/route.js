export async function GET() {
  const categories = [
    "Custom Art",
    "Mugs",
    "Frames",
    "Apparel",
    "Home Decor",
    "Accessories",
    "Jewelry",
    "Canvas Prints",
  ]

  return Response.json({ categories })
}
