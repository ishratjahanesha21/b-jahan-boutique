import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CategoryPage } from "@/components/shop/category-page"

const topsCategory = {
  name: "Tops & Blouses",
  title: "Women's Tops & Blouses Collection",
  description:
    "Discover our versatile collection of tops and blouses. From casual t-shirts to elegant blouses, find the perfect top to elevate your everyday style.",
  hero_image: "/women-tops-blouses.jpg",
}

export default function TopsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <CategoryPage category={topsCategory} categoryType="tops" />
      </main>
      <Footer />
    </div>
  )
}
