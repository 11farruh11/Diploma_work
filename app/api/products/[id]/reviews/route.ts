export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const response = await fetch(`http://localhost:8000/api/products/${id}/reviews/`, {
      credentials: "include",
    })

    if (!response.ok) throw new Error("Failed to fetch reviews")

    const data = await response.json()
    return Response.json(data)
  } catch (error) {
    console.error("Error fetching reviews:", error)
    return Response.json({ error: "Failed to fetch reviews" }, { status: 500 })
  }
}

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const body = await request.json()

    const response = await fetch(`http://localhost:8000/api/products/${id}/reviews/`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })

    if (!response.ok) throw new Error("Failed to submit review")

    const data = await response.json()
    return Response.json(data)
  } catch (error) {
    console.error("Error submitting review:", error)
    return Response.json({ error: "Failed to submit review" }, { status: 500 })
  }
}
