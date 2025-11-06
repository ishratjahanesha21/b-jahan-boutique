import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function Newsletter() {
  return (
    <section className="py-16 px-4" style={{ backgroundColor: "#540808" }}>
      <div className="container mx-auto text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Stay Fabulous</h2>
          <p className="text-white/80 mb-8 text-lg">
            Subscribe to our newsletter and be the first to discover new women's collections, exclusive offers, and
            style inspiration.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              className="flex-1 bg-white border-0 focus:ring-2 focus:ring-[#E08543]"
            />
            <Button
              style={{ backgroundColor: "#E08543" }}
              className="text-white hover:bg-[#895129] transition-colors px-8"
            >
              Subscribe
            </Button>
          </div>

          <p className="text-white/60 text-sm mt-4">We respect your privacy. Unsubscribe at any time.</p>
        </div>
      </div>
    </section>
  )
}
