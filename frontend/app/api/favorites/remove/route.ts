export async function POST(request: Request) {
  try {
    const body = await request.json()

    const response = await fetch("http://localhost:8000/api/favorites/remove/", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })

    if (!response.ok) throw new Error("Failed to remove favorite")

    const data = await response.json()
    return Response.json(data)
  } catch (error) {
    console.error("Error removing favorite:", error)
    return Response.json({ error: "Failed to remove favorite" }, { status: 500 })
  }
}
