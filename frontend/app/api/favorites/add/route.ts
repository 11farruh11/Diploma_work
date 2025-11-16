const favorites: number[] = []

export async function POST(request: Request) {
  try {
    const { product_id } = await request.json()

    if (!favorites.includes(product_id)) {
      favorites.push(product_id)
    }

    return Response.json({ message: "Added to favorites", favorites })
  } catch (error) {
    console.error("[v0] Error adding to favorites:", error)
    return Response.json({ error: "Failed to add to favorites" }, { status: 500 })
  }
}
