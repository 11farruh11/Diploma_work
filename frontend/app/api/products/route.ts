export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get("category")
    const search = searchParams.get("search")

    const products = [
      {
        id: 1,
        name: "Wireless Headphones",
        price: "79.99",
        image: "/wireless-headphones.png",
        description: "Premium wireless headphones with noise cancellation",
        stock: 15,
        category: "Electronics",
        rating: 4.5,
        reviews_count: 128,
      },
      {
        id: 2,
        name: "Laptop Stand",
        price: "49.99",
        image: "/laptop-stand.png",
        description: "Ergonomic aluminum laptop stand",
        stock: 22,
        category: "Electronics",
        rating: 4.8,
        reviews_count: 95,
      },
      {
        id: 3,
        name: "Bluetooth Speaker",
        price: "59.99",
        image: "/bluetooth-speaker.jpg",
        description: "Portable Bluetooth speaker with great sound",
        stock: 8,
        category: "Electronics",
        rating: 4.3,
        reviews_count: 156,
      },
      {
        id: 4,
        name: "Cotton T-Shirt",
        price: "24.99",
        image: "/cotton-tshirt.png",
        description: "Comfortable 100% organic cotton t-shirt",
        stock: 50,
        category: "Clothing",
        rating: 4.6,
        reviews_count: 243,
      },
      {
        id: 5,
        name: "Running Shoes",
        price: "129.99",
        image: "/running-shoes.jpg",
        description: "Professional running shoes with cushioning",
        stock: 12,
        category: "Clothing",
        rating: 4.7,
        reviews_count: 312,
      },
      {
        id: 6,
        name: "Programming Book",
        price: "39.99",
        image: "/programming-book.png",
        description: "Learn advanced web development techniques",
        stock: 30,
        category: "Books",
        rating: 4.4,
        reviews_count: 87,
      },
      {
        id: 7,
        name: "Desk Lamp",
        price: "34.99",
        image: "/modern-desk-lamp.png",
        description: "LED desk lamp with adjustable brightness",
        stock: 18,
        category: "Home & Garden",
        rating: 4.5,
        reviews_count: 176,
      },
      {
        id: 8,
        name: "Yoga Mat",
        price: "44.99",
        image: "/rolled-yoga-mat.png",
        description: "Non-slip yoga mat for all fitness levels",
        stock: 25,
        category: "Sports",
        rating: 4.6,
        reviews_count: 134,
      },
    ]

    let filtered = products

    if (search) {
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(search.toLowerCase()) ||
          p.description.toLowerCase().includes(search.toLowerCase()),
      )
    }

    if (category && category !== "all") {
      filtered = filtered.filter((p) => p.category === category)
    }

    return Response.json({ products: filtered })
  } catch (error) {
    console.error("[v0] Error fetching products:", error)
    return Response.json({ error: "Failed to fetch products" }, { status: 500 })
  }
}
