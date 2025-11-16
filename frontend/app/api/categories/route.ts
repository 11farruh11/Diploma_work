export async function GET() {
  try {
    const categories = [
      { id: 1, name: "Electronics" },
      { id: 2, name: "Clothing" },
      { id: 3, name: "Books" },
      { id: 4, name: "Home & Garden" },
      { id: 5, name: "Sports" },
    ]

    return Response.json({ categories })
  } catch (error) {
    console.error("[v0] Error fetching categories:", error)
    return Response.json({ error: "Failed to fetch categories" }, { status: 500 })
  }
}
