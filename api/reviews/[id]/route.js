export async function GET(request, { params }) {
  const reviews = [
    {
      _id: "1",
      rating: 5,
      title: "Amazing quality!",
      comment: "The portrait turned out beautifully. Highly recommended!",
      user: { name: "Jennifer K." },
      createdAt: "2025-01-15",
    },
    {
      _id: "2",
      rating: 5,
      title: "Perfect gift",
      comment: "My sister loved it! The customization options were perfect.",
      user: { name: "Michael R." },
      createdAt: "2025-01-10",
    },
    {
      _id: "3",
      rating: 4,
      title: "Great experience",
      comment: "Shipping was fast and the product arrived in perfect condition.",
      user: { name: "Sarah M." },
      createdAt: "2025-01-05",
    },
  ]

  return Response.json({ reviews })
}
