import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    // Forward request to Django backend
    const response = await fetch("http://localhost:8000/api/cart/", {
      credentials: "include",
    })

    if (!response.ok) throw new Error("Failed to fetch cart")

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error("Error fetching cart:", error)
    return NextResponse.json({ error: "Failed to fetch cart" }, { status: 500 })
  }
}
