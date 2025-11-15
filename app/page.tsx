import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ShoppingCart, Heart, Search, Star } from "lucide-react"

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold">ShopHub</div>
          <div className="flex items-center gap-4">
            <Link href="/products" className="text-sm font-medium hover:text-primary">
              Products
            </Link>
            <Link href="/favorites" className="text-sm font-medium hover:text-primary">
              Favorites
            </Link>
            <Link href="/cart" className="relative">
              <Button variant="outline" size="icon">
                <ShoppingCart className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 text-balance">Welcome to ShopHub</h1>
          <p className="text-xl text-muted-foreground mb-8 text-balance">
            Discover amazing products, read honest reviews, and shop with confidence
          </p>
          <Link href="/products">
            <Button size="lg">Start Shopping</Button>
          </Link>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <Card>
            <CardContent className="pt-6">
              <Search className="w-8 h-8 mb-4 text-primary" />
              <h3 className="font-semibold mb-2">Easy Search</h3>
              <p className="text-sm text-muted-foreground">
                Find exactly what you're looking for with our powerful search
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <Star className="w-8 h-8 mb-4 text-primary" />
              <h3 className="font-semibold mb-2">Honest Reviews</h3>
              <p className="text-sm text-muted-foreground">Read verified customer reviews to make informed decisions</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <Heart className="w-8 h-8 mb-4 text-primary" />
              <h3 className="font-semibold mb-2">Save Favorites</h3>
              <p className="text-sm text-muted-foreground">
                Create a wishlist of your favorite products to save for later
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-muted/40 mt-16">
        <div className="container mx-auto px-4 py-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 ShopHub. All rights reserved.</p>
        </div>
      </footer>
    </main>
  )
}
