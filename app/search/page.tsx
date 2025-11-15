"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Heart, ShoppingCart, Star, SearchIcon } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface Product {
  id: number
  name: string
  price: string
  image: string
  description: string
  stock: number
  rating: number
  reviews_count: number
  category: string
}

export default function SearchPage() {
  const searchParams = useSearchParams()
  const initialQuery = searchParams.get("q") || ""
  const [products, setProducts] = useState<Product[]>([])
  const [query, setQuery] = useState(initialQuery)
  const [loading, setLoading] = useState(!!initialQuery)
  const { toast } = useToast()

  useEffect(() => {
    if (initialQuery) {
      performSearch(initialQuery)
    }
  }, [])

  const performSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setProducts([])
      return
    }

    try {
      setLoading(true)
      const response = await fetch(`/api/search?q=${encodeURIComponent(searchQuery)}`, {
        credentials: "include",
      })

      if (response.ok) {
        const data = await response.json()
        setProducts(data.products || [])
      }
    } catch (err) {
      toast({
        title: "Error",
        description: "Failed to search products",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    await performSearch(query)
  }

  const handleAddToCart = async (productId: number) => {
    try {
      const response = await fetch("/api/cart/add", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ product_id: productId, quantity: 1 }),
      })

      if (response.ok) {
        toast({
          title: "Success",
          description: "Product added to cart",
        })
      }
    } catch (err) {
      toast({
        title: "Error",
        description: "Failed to add product to cart",
        variant: "destructive",
      })
    }
  }

  const handleAddToFavorites = async (productId: number) => {
    try {
      const response = await fetch("/api/favorites/add", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ product_id: productId }),
      })

      if (response.ok) {
        toast({
          title: "Success",
          description: "Added to favorites",
        })
      }
    } catch (err) {
      toast({
        title: "Error",
        description: "Failed to add to favorites",
        variant: "destructive",
      })
    }
  }

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-6">Search Products</h1>

        <form onSubmit={handleSearch} className="flex gap-2 mb-8">
          <Input
            type="text"
            placeholder="Search for products..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1"
          />
          <Button type="submit">
            <SearchIcon className="w-4 h-4 mr-2" />
            Search
          </Button>
        </form>

        {!query ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <SearchIcon className="w-16 h-16 text-muted-foreground mb-4" />
              <p className="text-lg font-medium mb-2">Start Searching</p>
              <p className="text-muted-foreground text-center">Enter a product name or description to find items</p>
            </CardContent>
          </Card>
        ) : loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : products.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <SearchIcon className="w-16 h-16 text-muted-foreground mb-4" />
              <p className="text-lg font-medium mb-2">No products found</p>
              <p className="text-muted-foreground text-center mb-6">
                Try searching for something else or browse our categories
              </p>
              <Link href="/products">
                <Button variant="outline">Browse All Products</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <>
            <p className="text-muted-foreground mb-6">
              Found {products.length} product{products.length !== 1 ? "s" : ""} for "{query}"
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative h-48 bg-muted">
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                    <Badge className="absolute top-2 right-2">{product.stock > 0 ? "In Stock" : "Out of Stock"}</Badge>
                  </div>
                  <CardContent className="pt-4">
                    <Link href={`/products/${product.id}`}>
                      <h3 className="font-semibold mb-2 hover:text-primary cursor-pointer">{product.name}</h3>
                    </Link>
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{product.description}</p>

                    <div className="flex items-center gap-1 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.round(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
                          }`}
                        />
                      ))}
                      <span className="text-xs text-muted-foreground ml-1">({product.reviews_count})</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold">${product.price}</span>
                    </div>
                  </CardContent>

                  <CardFooter className="gap-2">
                    <Button
                      className="flex-1"
                      disabled={product.stock === 0}
                      onClick={() => handleAddToCart(product.id)}
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Add to Cart
                    </Button>
                    <Button variant="outline" size="icon" onClick={() => handleAddToFavorites(product.id)}>
                      <Heart className="w-4 h-4" />
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  )
}
