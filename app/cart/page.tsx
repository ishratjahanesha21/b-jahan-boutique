import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CartPageContent } from "@/components/cart/cart-page-content"

export default function CartPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-12 px-4">
        <CartPageContent />
      </main>
      <Footer />
    </div>
  )
}
