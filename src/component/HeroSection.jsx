import { MapPin, Sparkles } from "lucide-react";
import SearchBar from "../component/SearchBar";
import CategoryScroll from "../component/CategoryScroll";

const HeroSection = () => (
  <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-accent/30 to-background pb-6 pt-4 sm:pb-8 sm:pt-6 md:pb-10 md:pt-8">
    <div className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
    <div className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-primary/5 blur-3xl" />

    <div className="relative mx-auto max-w-7xl px-4 md:px-6">
      <div className="md:hidden mb-4">
        <div className="flex items-center gap-1.5 mb-1">
          <span className="text-xl font-extrabold text-primary">Sindhuli</span>
          <span className="text-xl font-extrabold text-foreground">Bazar</span>
        </div>
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <MapPin size={12} className="text-primary" />
          <span>Sindhuli, Nepal</span>
        </div>
      </div>

      <div className="hidden md:block mb-6 text-center">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary mb-3">
          <Sparkles size={12} />
          Fresh deals every day
        </div>
        <h1 className="text-3xl lg:text-4xl font-extrabold text-foreground leading-tight">
          Discover <span className="text-primary">Local Products</span> <br className="hidden lg:block" />
          Delivered to Your Door
        </h1>
        <p className="mt-2 text-sm text-muted-foreground max-w-md mx-auto">
          Shop from trusted vendors in Sindhuli — fresh produce, electronics, fashion & more.
        </p>
      </div>

      <div className="md:hidden mb-4">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-2.5 py-0.5 text-[10px] font-medium text-primary mb-2">
          <Sparkles size={10} />
          Fresh deals every day
        </div>
        <h1 className="text-lg font-bold text-foreground leading-snug">
          Discover <span className="text-primary">Local Products</span> Near You
        </h1>
      </div>

      <div className="max-w-2xl mx-auto md:mb-2">
        <SearchBar />
      </div>

      <div className="mt-4 sm:mt-5">
        <CategoryScroll />
      </div>
    </div>
  </section>
);

export default HeroSection;
