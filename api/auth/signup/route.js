export async function POST(request) {
  try {
    const { name, email, password } = await request.json()

    // Mock signup - replace with real backend call
    const user = {
      _id: "1",
      name,
      email,
    }

    const token = "mock-jwt-token-" + Date.now()

    return Response.json({ token, user })
  } catch (error) {
    return Response.json({ message: "Signup failed" }, { status: 400 })
  }
}
