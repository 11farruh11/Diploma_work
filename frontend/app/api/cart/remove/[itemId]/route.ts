import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest, { params }: { params: { itemId: string } }) {
  try {
    const cookies = request.cookies
    const sessionId = cookies.get("sessionid")?.value

    if (!sessionId) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 })
    }

    const response = await fetch(`http://localhost:8000/cart/remove/${params.itemId}/`, {
      method: "POST",
      headers: {
        Cookie: `sessionid=${sessionId}`,
      },
    })

    if (!response.ok) {
      return NextResponse.json({ error: "Failed to remove from cart" }, { status: response.status })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
