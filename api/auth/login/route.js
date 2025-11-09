export async function POST(request) {
  try {
    const { email, password } = await request.json()

    // Mock authentication - replace with real backend call
    const user = {
      _id: "1",
      name: "John Doe",
      email,
    }

    const token = "mock-jwt-token-" + Date.now()

    return Response.json({ token, user })
  } catch (error) {
    return Response.json({ message: "Login failed" }, { status: 400 })
  }
}
