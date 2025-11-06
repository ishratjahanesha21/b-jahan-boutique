import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ShopPage } from "@/components/shop/shop-page"

export default function Shop() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-12 px-4">
        <ShopPage />
      </main>
      <Footer />
    </div>
  )
}
