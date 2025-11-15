"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

interface CartSummaryProps {
  items: any[]
  totalPrice: number
}

export default function CartSummary({ items, totalPrice }: CartSummaryProps) {
  const TAX_RATE = 0.1 // 10% tax
  const tax = totalPrice * TAX_RATE
  const finalTotal = totalPrice + tax

  return (
    <Card className="sticky top-4">
      <CardHeader>
        <CardTitle>Order Summary</CardTitle>
        <CardDescription>
          {items.length} {items.length === 1 ? "item" : "items"}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Subtotal */}
        <div className="flex justify-between">
          <span className="text-muted-foreground">Subtotal</span>
          <span className="font-medium">${totalPrice.toFixed(2)}</span>
        </div>

        {/* Tax */}
        <div className="flex justify-between">
          <span className="text-muted-foreground">Tax (10%)</span>
          <span className="font-medium">${tax.toFixed(2)}</span>
        </div>

        {/* Shipping */}
        <div className="flex justify-between">
          <span className="text-muted-foreground">Shipping</span>
          <span className="font-medium text-green-600">Free</span>
        </div>

        <Separator />

        {/* Total */}
        <div className="flex justify-between items-center">
          <span className="font-semibold">Total</span>
          <span className="text-2xl font-bold">${finalTotal.toFixed(2)}</span>
        </div>

        {/* Checkout Button */}
        <Button className="w-full" size="lg">
          Proceed to Checkout
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>

        {/* Continue Shopping */}
        <Button variant="outline" className="w-full bg-transparent" asChild>
          <Link href="/products">Continue Shopping</Link>
        </Button>
      </CardContent>
    </Card>
  )
}
