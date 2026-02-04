"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { useCart } from "@/lib/cart-context"
import { FloatingCTA } from "@/components/floating-cta"
import Link from "next/link"
import Image from "next/image"
import { ShoppingBag, MessageCircle, Plus, Check, Star, Sparkles, X, ChevronLeft } from "lucide-react"

// Product data - Shoppable items
const shoppableCategories = [
  {
    id: "signature",
    name: "Signature Cakes",
    description: "Our classic cakes, perfect for birthdays and celebrations",
    image: "/images/cake-signature.jpg",
    products: [
      { id: "sig-1", name: "Classic Vanilla", description: "Light and fluffy vanilla sponge with buttercream", price: 45, serves: "8-10" },
      { id: "sig-2", name: "Rich Chocolate", description: "Decadent chocolate layers with ganache", price: 50, serves: "8-10" },
      { id: "sig-3", name: "Red Velvet", description: "Classic southern favorite with cream cheese frosting", price: 55, serves: "8-10" },
      { id: "sig-4", name: "Carrot Cake", description: "Spiced carrot cake with walnuts and cream cheese", price: 55, serves: "10-12" },
      { id: "sig-5", name: "Lemon Drizzle", description: "Zesty lemon sponge with citrus glaze", price: 48, serves: "8-10" },
    ],
  },
  {
    id: "eggless",
    name: "Eggless Cakes",
    description: "Delicious cakes made without eggs, same great taste",
    image: "/images/cake-signature.jpg",
    products: [
      { id: "egg-1", name: "Eggless Vanilla", description: "Soft vanilla sponge, completely eggless", price: 50, serves: "8-10" },
      { id: "egg-2", name: "Eggless Chocolate", description: "Rich chocolate cake without eggs", price: 55, serves: "8-10" },
      { id: "egg-3", name: "Eggless Red Velvet", description: "Our red velvet recipe, egg-free", price: 60, serves: "8-10" },
    ],
  },
  {
    id: "cupcakes",
    name: "Cupcakes",
    description: "Perfect little treats for any occasion",
    image: "/images/cupcakes.jpg",
    products: [
      { id: "cup-1", name: "Vanilla Cupcakes (6 pack)", description: "Classic vanilla with buttercream swirl", price: 24, serves: "6" },
      { id: "cup-2", name: "Chocolate Cupcakes (6 pack)", description: "Rich chocolate with chocolate frosting", price: 24, serves: "6" },
      { id: "cup-3", name: "Red Velvet Cupcakes (6 pack)", description: "Mini red velvet with cream cheese", price: 27, serves: "6" },
      { id: "cup-4", name: "Assorted Box (12 pack)", description: "Mix of our most popular flavors", price: 45, serves: "12" },
    ],
  },
  {
    id: "cookies",
    name: "Cookies",
    description: "Decorated sugar cookies and classic favorites",
    image: "/images/cookies.jpg",
    products: [
      { id: "cook-1", name: "Decorated Cookies (6 pack)", description: "Custom decorated sugar cookies", price: 30, serves: "6" },
      { id: "cook-2", name: "Chocolate Chip (12 pack)", description: "Classic chocolate chip cookies", price: 18, serves: "12" },
      { id: "cook-3", name: "Assorted Cookie Box", description: "Mix of decorated and classic cookies", price: 35, serves: "12" },
    ],
  },
]

// Inquiry only items
const inquiryCategories = [
  {
    id: "custom",
    name: "Custom Cakes",
    description: "Birthdays, graduations, gender reveals, baptisms and more",
    image: "/images/cake-custom.jpg",
    startingPrice: 75,
    examples: ["Birthday themes", "Character cakes", "Photo cakes", "3D designs"],
  },
  {
    id: "wedding",
    name: "Wedding Cakes",
    description: "Say 'I do' in style with the best wedding cakes in Windsor",
    image: "/images/cake-wedding.jpg",
    startingPrice: 200,
    examples: ["Tiered elegance", "Floral designs", "Modern minimalist", "Rustic charm"],
  },
]

// Product detail modal component
function ProductModal({ 
  category, 
  onClose 
}: { 
  category: typeof shoppableCategories[0]
  onClose: () => void 
}) {
  const { addItem } = useCart()
  const [addedItems, setAddedItems] = useState<Set<string>>(new Set())

  const handleAddToCart = (product: typeof category.products[0]) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: category.image,
      category: category.name,
    })
    setAddedItems(prev => new Set(prev).add(product.id))
    setTimeout(() => {
      setAddedItems(prev => {
        const next = new Set(prev)
        next.delete(product.id)
        return next
      })
    }, 1500)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative w-full max-w-2xl max-h-[90vh] bg-background rounded-t-3xl sm:rounded-3xl overflow-hidden animate-in slide-in-from-bottom duration-300 sm:mx-4">
        {/* Header with image */}
        <div className="relative h-48 sm:h-56">
          <Image
            src={category.image || "/placeholder.svg"}
            alt={category.name}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
          
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-colors"
          >
            <X className="h-5 w-5 text-white" />
          </button>
          
          {/* Back button */}
          <button
            onClick={onClose}
            className="absolute top-4 left-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-colors sm:hidden"
          >
            <ChevronLeft className="h-5 w-5 text-white" />
          </button>
          
          {/* Title */}
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <h2 className="text-2xl sm:text-3xl font-semibold text-white">{category.name}</h2>
            <p className="text-white/80 text-sm mt-1">{category.description}</p>
          </div>
        </div>
        
        {/* Products list */}
        <div className="p-6 overflow-y-auto max-h-[50vh]">
          <div className="space-y-3">
            {category.products.map((product) => {
              const isAdded = addedItems.has(product.id)
              return (
                <div
                  key={product.id}
                  className="flex items-center gap-4 p-4 bg-secondary/50 rounded-xl"
                >
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-foreground">{product.name}</h4>
                    <p className="text-sm text-muted-foreground mt-0.5">{product.description}</p>
                    <p className="text-xs text-muted-foreground mt-1">Serves {product.serves}</p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-semibold text-foreground text-lg">${product.price}</span>
                    <Button
                      onClick={() => handleAddToCart(product)}
                      className={`rounded-full h-10 w-10 p-0 transition-all ${
                        isAdded 
                          ? "bg-green-500 hover:bg-green-500" 
                          : "bg-coral hover:bg-coral/90"
                      } text-white`}
                    >
                      {isAdded ? <Check className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
                    </Button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

// Category card component
function CategoryCard({ 
  category, 
  type,
  onClick 
}: { 
  category: typeof shoppableCategories[0] | typeof inquiryCategories[0]
  type: "shop" | "inquiry"
  onClick: () => void 
}) {
  const isShoppable = type === "shop"

  return (
    <button
      onClick={onClick}
      className="group text-left w-full bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={category.image || "/placeholder.svg"}
          alt={category.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        
        {/* Badge */}
        <div className="absolute top-4 left-4">
          {isShoppable ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-coral text-white text-xs font-medium shadow-lg">
              <ShoppingBag className="h-3.5 w-3.5" />
              Add to Cart
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gold text-foreground text-xs font-medium shadow-lg">
              <Sparkles className="h-3.5 w-3.5" />
              Custom Order
            </span>
          )}
        </div>
      </div>
      
      {/* Content */}
      <div className="p-5">
        <h3 className="text-xl font-semibold text-foreground mb-1 group-hover:text-coral transition-colors">
          {category.name}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-2">{category.description}</p>
        
        {/* Price hint */}
        <div className="mt-3 pt-3 border-t border-border">
          {isShoppable ? (
            <p className="text-sm text-muted-foreground">
              From <span className="font-semibold text-foreground">${Math.min(...(category as typeof shoppableCategories[0]).products.map(p => p.price))}</span>
            </p>
          ) : (
            <p className="text-sm text-muted-foreground">
              Starting at <span className="font-semibold text-foreground">${(category as typeof inquiryCategories[0]).startingPrice}</span>
            </p>
          )}
        </div>
      </div>
    </button>
  )
}

// Inquiry modal for custom/wedding cakes
function InquiryModal({ 
  category, 
  onClose 
}: { 
  category: typeof inquiryCategories[0]
  onClose: () => void 
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative w-full max-w-2xl max-h-[90vh] bg-background rounded-t-3xl sm:rounded-3xl overflow-hidden animate-in slide-in-from-bottom duration-300 sm:mx-4">
        {/* Header with image */}
        <div className="relative h-56 sm:h-64">
          <Image
            src={category.image || "/placeholder.svg"}
            alt={category.name}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
          
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-colors"
          >
            <X className="h-5 w-5 text-white" />
          </button>
          
          {/* Title */}
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gold text-foreground text-xs font-medium mb-3">
              <Sparkles className="h-3.5 w-3.5" />
              Custom Order
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-white">{category.name}</h2>
          </div>
        </div>
        
        {/* Content */}
        <div className="p-6">
          <p className="text-muted-foreground mb-6">{category.description}</p>
          
          <div className="mb-6">
            <h4 className="font-medium text-foreground mb-3">Popular options include:</h4>
            <div className="flex flex-wrap gap-2">
              {category.examples.map((example) => (
                <span key={example} className="px-3 py-1.5 bg-secondary rounded-full text-sm text-foreground">
                  {example}
                </span>
              ))}
            </div>
          </div>
          
          <div className="bg-secondary/50 rounded-xl p-4 mb-6">
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">Starting at ${category.startingPrice}</span>
              {" "}— Final price depends on design complexity, size, and decorations.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <Button asChild className="flex-1 rounded-full bg-coral hover:bg-coral/90 text-white h-12">
              <Link href={`/contact?category=${encodeURIComponent(category.name)}`}>
                <MessageCircle className="mr-2 h-5 w-5" />
                Request a Quote
              </Link>
            </Button>
            <Button asChild variant="outline" className="flex-1 rounded-full h-12 bg-transparent">
              <a href="https://wa.me/" target="_blank" rel="noopener noreferrer">
                Message on WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function MenuPage() {
  const [selectedShopCategory, setSelectedShopCategory] = useState<typeof shoppableCategories[0] | null>(null)
  const [selectedInquiryCategory, setSelectedInquiryCategory] = useState<typeof inquiryCategories[0] | null>(null)
  const { totalItems, setIsCartOpen } = useCart()

  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <FloatingCTA />

      {/* Hero */}
      <section className="pt-32 pb-12 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="inline-flex items-center gap-2 text-coral uppercase tracking-widest mb-4 text-sm font-medium">
            <Sparkles className="h-4 w-4" />
            Our Menu
            <Sparkles className="h-4 w-4" />
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-foreground mb-6 text-balance">
            Fresh baked, made with love
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            100% Halal certified. Everything is baked fresh to order.
          </p>
        </div>
      </section>

      {/* Trust badges */}
      <section className="pb-8 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-wrap gap-3 justify-center">
            <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-secondary text-foreground text-sm">
              <Star className="h-4 w-4 fill-gold text-gold" />
              100% Halal
            </span>
            <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-secondary text-foreground text-sm">
              Fresh Made to Order
            </span>
            <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-secondary text-foreground text-sm">
              Windsor Local
            </span>
          </div>
        </div>
      </section>

      {/* Floating Cart Button */}
      {totalItems > 0 && (
        <button
          onClick={() => setIsCartOpen(true)}
          className="fixed bottom-24 left-6 z-40 flex items-center gap-2 bg-foreground text-background px-5 py-3 rounded-full shadow-lg hover:scale-105 transition-transform"
        >
          <ShoppingBag className="h-5 w-5" />
          <span className="font-medium">{totalItems} item{totalItems > 1 ? "s" : ""}</span>
        </button>
      )}

      {/* Shop Section */}
      <section className="py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <ShoppingBag className="h-6 w-6 text-coral" />
            <h2 className="text-2xl font-semibold text-foreground">Order Online</h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {shoppableCategories.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                type="shop"
                onClick={() => setSelectedShopCategory(category)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Custom Orders Section */}
      <section className="py-12 px-6 bg-secondary/30">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <Sparkles className="h-6 w-6 text-gold" />
            <h2 className="text-2xl font-semibold text-foreground">Custom Orders</h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl">
            {inquiryCategories.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                type="inquiry"
                onClick={() => setSelectedInquiryCategory(category)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-semibold text-foreground mb-4">
            Have something special in mind?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            We love bringing your cake dreams to life. Contact us to discuss your custom order.
          </p>
          <Button asChild size="lg" className="rounded-full bg-coral hover:bg-coral/90 text-white px-8">
            <Link href="/contact">
              <MessageCircle className="mr-2 h-5 w-5" />
              Get in Touch
            </Link>
          </Button>
        </div>
      </section>

      <Footer />

      {/* Modals */}
      {selectedShopCategory && (
        <ProductModal
          category={selectedShopCategory}
          onClose={() => setSelectedShopCategory(null)}
        />
      )}
      
      {selectedInquiryCategory && (
        <InquiryModal
          category={selectedInquiryCategory}
          onClose={() => setSelectedInquiryCategory(null)}
        />
      )}
    </main>
  )
}
