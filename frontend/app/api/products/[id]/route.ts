export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const response = await fetch(`http://localhost:8000/api/products/${id}/`, {
      credentials: "include",
    })

    if (!response.ok) throw new Error("Failed to fetch product")

    const data = await response.json()
    return Response.json(data)
  } catch (error) {
    console.error("Error fetching product:", error)
    return Response.json({ error: "Failed to fetch product" }, { status: 500 })
  }
}
