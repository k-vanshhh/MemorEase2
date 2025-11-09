export async function GET() {
  const artists = [
    {
      _id: "1",
      name: "Sarah Anderson",
      specialty: "Portrait Artist",
      bio: "Specializing in custom watercolor portraits capturing the essence of your loved ones.",
      avatar: "/artist-sarah.jpg",
      followers: 1240,
      verified: true,
    },
    {
      _id: "2",
      name: "Marcus Chen",
      specialty: "Digital Designer",
      bio: "Creating stunning digital art and custom illustrations for personalized gifts.",
      avatar: "/artist-marcus.jpg",
      followers: 892,
      verified: true,
    },
    {
      _id: "3",
      name: "Emma Thompson",
      specialty: "Ceramic Artist",
      bio: "Hand-crafted ceramic pieces and custom pottery for every occasion.",
      avatar: "/artist-emma.jpg",
      followers: 567,
      verified: true,
    },
    {
      _id: "4",
      name: "David Miller",
      specialty: "Woodwork Designer",
      bio: "Custom wooden gifts and home decor with intricate designs.",
      avatar: "/artist-david.jpg",
      followers: 734,
      verified: false,
    },
    {
      _id: "5",
      name: "Lisa Park",
      specialty: "Jewelry Designer",
      bio: "Creating personalized jewelry pieces that tell your unique story.",
      avatar: "/artist-lisa.jpg",
      followers: 1089,
      verified: true,
    },
    {
      _id: "6",
      name: "James Wilson",
      specialty: "Canvas Painter",
      bio: "Large-scale custom canvas paintings and murals for your space.",
      avatar: "/artist-james.jpg",
      followers: 945,
      verified: true,
    },
  ]

  return Response.json({ artists })
}
