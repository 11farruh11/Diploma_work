import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest, { params }: { params: { itemId: string } }) {
  try {
    const { quantity } = await request.json()
    const cookies = request.cookies
    const sessionId = cookies.get("sessionid")?.value

    if (!sessionId) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 })
    }

    const formData = new FormData()
    formData.append("quantity", quantity.toString())

    const response = await fetch(`http://localhost:8000/cart/update/${params.itemId}/`, {
      method: "POST",
      headers: {
        Cookie: `sessionid=${sessionId}`,
      },
      body: formData,
    })

    if (!response.ok) {
      return NextResponse.json({ error: "Failed to update cart" }, { status: response.status })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
