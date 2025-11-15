const cartItems: Array<{ product_id: number; quantity: number }> = []

export async function POST(request: Request) {
  try {
    const { product_id, quantity } = await request.json()

    const existingItem = cartItems.find((item) => item.product_id === product_id)

    if (existingItem) {
      existingItem.quantity += quantity
    } else {
      cartItems.push({ product_id, quantity })
    }

    return Response.json({ message: "Added to cart", cart: cartItems })
  } catch (error) {
    console.error("[v0] Error adding to cart:", error)
    return Response.json({ error: "Failed to add to cart" }, { status: 500 })
  }
}
