import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CategoryPage } from "@/components/shop/category-page"

const bottomsCategory = {
  name: "Bottoms",
  title: "Women's Bottoms Collection",
  description:
    "Find your perfect fit with our curated selection of women's bottoms. From classic jeans to elegant trousers and skirts, discover styles that flatter and comfort.",
  hero_image: "/women-bottoms-jeans-skirts.jpg",
}

export default function BottomsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <CategoryPage category={bottomsCategory} categoryType="bottoms" />
      </main>
      <Footer />
    </div>
  )
}
