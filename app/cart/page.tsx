"use client"

import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ShoppingCart, ArrowRight } from "lucide-react"
import Link from "next/link"
import CartItemCard from "@/components/cart/cart-item-card"
import CartSummary from "@/components/cart/cart-summary"

interface CartItem {
  id: number
  product: {
    id: number
    name: string
    price: string
    image: string
  }
  quantity: number
  total_price: string
}

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchCart()
  }, [])

  const fetchCart = async () => {
    try {
      setLoading(true)
      const response = await fetch("/api/cart", {
        credentials: "include",
      })
      if (!response.ok) throw new Error("Failed to load cart")
      const data = await response.json()
      setCartItems(data.items || [])
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load cart")
    } finally {
      setLoading(false)
    }
  }

  const handleUpdateQuantity = async (itemId: number, quantity: number) => {
    try {
      const response = await fetch(`/api/cart/update/${itemId}`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantity }),
      })
      if (!response.ok) throw new Error("Failed to update quantity")
      fetchCart()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update cart")
    }
  }

  const handleRemoveItem = async (itemId: number) => {
    try {
      const response = await fetch(`/api/cart/remove/${itemId}`, {
        method: "POST",
        credentials: "include",
      })
      if (!response.ok) throw new Error("Failed to remove item")
      fetchCart()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to remove item")
    }
  }

  const totalPrice = cartItems.reduce((sum, item) => sum + Number.parseFloat(item.total_price), 0)

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <ShoppingCart className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
          <p className="text-muted-foreground">Loading cart...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card className="border-destructive/50 bg-destructive/10">
          <CardContent className="pt-6">
            <p className="text-destructive">{error}</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Shopping Cart</h1>
        <p className="text-muted-foreground">
          {cartItems.length} {cartItems.length === 1 ? "item" : "items"} in your cart
        </p>
      </div>

      {cartItems.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <ShoppingCart className="w-16 h-16 text-muted-foreground mb-4" />
            <p className="text-lg font-medium mb-2">Your cart is empty</p>
            <p className="text-muted-foreground mb-6">Start shopping to add items to your cart</p>
            <Button asChild>
              <Link href="/products">
                Continue Shopping
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <CartItemCard
                key={item.id}
                item={item}
                onQuantityChange={(qty) => handleUpdateQuantity(item.id, qty)}
                onRemove={() => handleRemoveItem(item.id)}
              />
            ))}
          </div>

          {/* Summary */}
          <div>
            <CartSummary items={cartItems} totalPrice={totalPrice} />
          </div>
        </div>
      )}
    </main>
  )
}
