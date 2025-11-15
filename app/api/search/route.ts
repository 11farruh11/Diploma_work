export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get("q")

    if (!query) {
      return Response.json({ products: [], count: 0 })
    }

    const response = await fetch(`http://localhost:8000/shop/api/search/?q=${encodeURIComponent(query)}`, {
      credentials: "include",
    })

    if (!response.ok) throw new Error("Failed to search products")

    const data = await response.json()
    return Response.json(data)
  } catch (error) {
    console.error("Error searching products:", error)
    return Response.json({ error: "Failed to search products" }, { status: 500 })
  }
}
