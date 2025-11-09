export async function GET() {
  const guides = [
    {
      _id: "1",
      title: "Perfect Gifts for Pet Lovers",
      description:
        "Find the ideal personalized gifts for the pet lover in your life with custom pet portraits and accessories.",
      image: "/pet-gifts.png",
    },
    {
      _id: "2",
      title: "Anniversary Gifts That Last",
      description: "Celebrate your love with custom anniversary gifts from talented artists.",
      image: "/anniversary-gifts.jpg",
    },
    {
      _id: "3",
      title: "Baby Shower Surprises",
      description: "Welcome the new addition with personalized baby gifts and nursery decor.",
      image: "/baby-gifts.jpg",
    },
    {
      _id: "4",
      title: "Wedding Favors & Gifts",
      description: "Make your special day memorable with custom wedding gifts and favors.",
      image: "/wedding-gifts.jpg",
    },
  ]

  return Response.json({ guides })
}
