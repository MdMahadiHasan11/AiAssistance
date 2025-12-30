// import { ProductCard } from "@/components/product-card"
// import { ThemeToggle } from "@/components/theme-toggle"

// export default function Home() {
//   return (
//     <main className="h-screen flex items-center justify-center bg-background overflow-hidden">
//       <ThemeToggle />
//       <ProductCard />
//     </main>
//   )
// }
import { AIChat } from "@/components/ai-chat";
import { Navbar } from "@/components/navber";
import { ProductCard } from "@/components/product-card";
export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />

      <div className="flex-1 flex items-center justify-center p-4 pt-20">
        <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-balance">
              Experience the Future of{" "}
              <span className="text-primary">Shopping</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Explore our curated selection of premium products, powered by
              cutting-edge AI assistance to help you find exactly what you need.
            </p>
            <div className="flex items-center gap-4">
              <button className="bg-primary text-primary-foreground px-8 py-3 rounded-full font-medium hover:opacity-90 transition-opacity">
                Shop Now
              </button>
              <button className="border border-input px-8 py-3 rounded-full font-medium hover:bg-accent transition-colors">
                Learn More
              </button>
            </div>
          </div>
          <div className="flex justify-center md:justify-end">
            <ProductCard />
          </div>
        </div>
      </div>

      <AIChat />
    </main>
  );
}
