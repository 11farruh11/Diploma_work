let favorites: number[] = []

export async function GET() {
  try {
    return Response.json({ favorites })
  } catch (error) {
    console.error("[v0] Error fetching favorites:", error)
    return Response.json({ error: "Failed to fetch favorites" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const { product_id } = await request.json()

    if (favorites.includes(product_id)) {
      favorites = favorites.filter((id) => id !== product_id)
      return Response.json({ message: "Removed from favorites" })
    } else {
      favorites.push(product_id)
      return Response.json({ message: "Added to favorites" })
    }
  } catch (error) {
    console.error("[v0] Error updating favorites:", error)
    return Response.json({ error: "Failed to update favorites" }, { status: 500 })
  }
}
