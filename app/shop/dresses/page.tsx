import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CategoryPage } from "@/components/shop/category-page"

const dressesCategory = {
  name: "Dresses",
  title: "Women's Dresses Collection",
  description:
    "Explore our stunning collection of dresses for every occasion. From casual day dresses to elegant evening wear, find the perfect dress that makes you feel confident and beautiful.",
  hero_image: "/diverse-women-dresses.png",
}

export default function DressesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <CategoryPage category={dressesCategory} categoryType="dresses" />
      </main>
      <Footer />
    </div>
  )
}
