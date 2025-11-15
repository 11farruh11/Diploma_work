"use client"

import type React from "react"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Trash2 } from "lucide-react"
import Image from "next/image"

interface CartItemProps {
  item: {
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
  onQuantityChange: (quantity: number) => void
  onRemove: () => void
}

export default function CartItemCard({ item, onQuantityChange, onRemove }: CartItemProps) {
  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const qty = Math.max(1, Number.parseInt(e.target.value) || 1)
    onQuantityChange(qty)
  }

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex gap-4">
          {/* Product Image */}
          <div className="relative w-24 h-24 flex-shrink-0 bg-muted rounded-lg overflow-hidden">
            {item.product.image ? (
              <Image
                src={item.product.image || "/placeholder.svg"}
                alt={item.product.name}
                fill
                className="object-cover"
              />
            ) : (
              <div className="flex items-center justify-center w-full h-full">
                <span className="text-xs text-muted-foreground">No image</span>
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold mb-1 truncate">{item.product.name}</h3>
            <p className="text-sm text-muted-foreground mb-3">${item.product.price}</p>

            {/* Quantity Control */}
            <div className="flex items-center gap-2">
              <label htmlFor={`qty-${item.id}`} className="text-xs text-muted-foreground">
                Qty:
              </label>
              <Input
                id={`qty-${item.id}`}
                type="number"
                min="1"
                value={item.quantity}
                onChange={handleQuantityChange}
                className="w-16 h-8"
              />
            </div>
          </div>

          {/* Price & Remove */}
          <div className="flex flex-col items-end justify-between">
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Total</p>
              <p className="text-lg font-semibold">${item.total_price}</p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onRemove}
              className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
