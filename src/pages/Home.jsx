import { Link } from "react-router-dom";
import { ArrowRight, MapPin, ShoppingBag, Sparkles, Star, Truck, Shield, Clock } from "lucide-react";


import heroImage from "../assets/hero-market.jpg";
import { vendors, products } from "../data/mockData";
import TopNav from "../component/TopNav";
import SearchBar from "../component/SearchBar";
import CategoryScroll from "../component/CategoryScroll";
import BottomNav from "../component/BottomNav";

const stats = [
  { icon: ShoppingBag, label: "500+ Products", desc: "Curated locally" },
  { icon: Truck, label: "Fast Delivery", desc: "Same day available" },
  { icon: Shield, label: "Trusted Vendors", desc: "Verified sellers" },
  { icon: Clock, label: "24/7 Support", desc: "Always available" },
];

const Home = () => (
  <div className="min-h-screen bg-background pb-20 md:pb-0">
    <TopNav />

    {/* ── HERO ── */}
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Sindhuli Bazar marketplace"
          className="h-full w-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/70 via-foreground/50 to-background" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        <div className="pt-6 pb-2 md:hidden">
          <div className="flex items-center gap-1.5 mb-1">
            <span className="text-xl font-extrabold text-primary-foreground drop-shadow-lg">Sindhuli</span>
            <span className="text-xl font-extrabold text-primary drop-shadow-lg">Bazar</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-primary-foreground/80">
            <MapPin size={12} />
            <span>Sindhuli, Nepal</span>
          </div>
        </div>

        <div className="flex flex-col items-start justify-center py-8 sm:py-14 md:py-20 lg:py-28 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 backdrop-blur-md px-3 py-1 text-[10px] sm:text-xs font-semibold text-primary-foreground mb-3 sm:mb-4">
            <Sparkles size={12} className="text-primary" />
            Your Local Marketplace
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-primary-foreground leading-[1.1] tracking-tight">
            Shop <span className="text-primary">Local,</span><br />
            Live <span className="text-primary">Better</span>
          </h1>

          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-primary-foreground/80 max-w-md leading-relaxed">
            Discover the best products from trusted vendors in Sindhuli — electronics, fashion, fresh produce & more, delivered to your door.
          </p>

          <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <Link
              to="/explore"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/30 transition-all hover:brightness-110 hover:shadow-xl hover:shadow-primary/40 active:scale-[0.97]"
            >
              <ShoppingBag size={16} />
              Explore Market
              <ArrowRight size={14} />
            </Link>
            <button className="inline-flex items-center justify-center gap-2 rounded-2xl border border-primary-foreground/20 bg-primary-foreground/10 backdrop-blur-md px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary-foreground/20 active:scale-[0.97]">
              Browse Vendors
            </button>
          </div>
        </div>

        <div className="pb-8 sm:pb-12 md:pb-16 max-w-2xl">
          <SearchBar/>
        </div>
      </div>
    </section>

    {/* ── STATS BAR ── */}
    <section className="relative -mt-6 z-10 mx-auto max-w-7xl px-4 md:px-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3.5 sm:p-4 shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5"
          >
            <div className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">
              <s.icon size={18} className="text-primary" />
            </div>
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-bold text-foreground truncate">{s.label}</p>
              <p className="text-[10px] sm:text-xs text-muted-foreground truncate">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* ── CATEGORIES ── */}
    <section className="mx-auto max-w-7xl px-4 md:px-6 mt-8 sm:mt-10">
      <h2 className="text-lg sm:text-xl font-bold text-foreground mb-3 sm:mb-4">Shop by Category</h2>
      <CategoryScroll />
    </section>

    {/* ── FEATURED VENDORS ── */}
    <section className="mx-auto max-w-7xl px-4 md:px-6 mt-8 sm:mt-10">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg sm:text-xl font-bold text-foreground">Top Vendors</h2>
        <Link to="/explore" className="text-xs sm:text-sm font-semibold text-primary hover:underline flex items-center gap-1">
          See all <ArrowRight size={14} />
        </Link>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
        {vendors.slice(0, 6).map((v) => (
          <div key={v.id} className="group rounded-2xl border border-border bg-card overflow-hidden shadow-sm transition-all hover:shadow-lg hover:-translate-y-1">
            <div className="aspect-[4/3] overflow-hidden">
              <img src={v.image} alt={v.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />
            </div>
            <div className="p-2.5 sm:p-3">
              <p className="text-xs sm:text-sm font-bold text-foreground truncate">{v.name}</p>
              <div className="flex items-center gap-1 mt-1">
                <Star size={11} className="fill-primary text-primary" />
                <span className="text-[10px] sm:text-xs font-semibold text-foreground">{v.rating}</span>
                <span className="text-[10px] text-muted-foreground">• {v.deliveryTime}</span>
              </div>
              {v.freeDelivery && (
                <span className="mt-1.5 inline-block rounded-full bg-primary/10 px-2 py-0.5 text-[9px] sm:text-[10px] font-semibold text-primary">
                  Free Delivery
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* ── TRENDING PRODUCTS ── */}
    <section className="mx-auto max-w-7xl px-4 md:px-6 mt-8 sm:mt-10 mb-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg sm:text-xl font-bold text-foreground">Trending Now</h2>
        <Link to="/explore" className="text-xs sm:text-sm font-semibold text-primary hover:underline flex items-center gap-1">
          View all <ArrowRight size={14} />
        </Link>
      </div>
      <div className="flex gap-3 sm:gap-4 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0" style={{ scrollbarWidth: "none" }}>
        {products.slice(0, 6).map((p) => (
          <div key={p.id} className="group shrink-0 w-36 sm:w-44 rounded-2xl border border-border bg-card overflow-hidden shadow-sm transition-all hover:shadow-lg hover:-translate-y-1">
            <div className="aspect-square overflow-hidden relative">
              <img src={p.image} alt={p.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />
              <div className="absolute top-2 right-2 flex items-center gap-0.5 rounded-full bg-foreground/60 backdrop-blur-sm px-1.5 py-0.5">
                <Star size={9} className="fill-primary text-primary" />
                <span className="text-[9px] font-bold text-primary-foreground">{p.rating}</span>
              </div>
            </div>
            <div className="p-2.5 sm:p-3">
              <p className="text-[11px] sm:text-xs font-bold text-foreground line-clamp-1">{p.name}</p>
              <p className="text-[10px] text-muted-foreground truncate">{p.vendor}</p>
              <p className="mt-1 text-sm font-extrabold text-primary">Rs {p.price.toLocaleString()}</p>
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* ── CTA BANNER ── */}
    <section className="mx-auto max-w-7xl px-4 md:px-6 mb-10">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary to-primary/80 p-6 sm:p-10 md:p-14">
        <div className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full bg-primary-foreground/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-primary-foreground/5 blur-2xl" />
        <div className="relative max-w-lg">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-primary-foreground leading-tight">
            Become a Vendor on<br />Sindhuli Bazar
          </h2>
          <p className="mt-2 text-sm text-primary-foreground/80 max-w-sm">
            Join hundreds of local sellers and reach thousands of customers in your area.
          </p>
          <button className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-primary-foreground px-6 py-3 text-sm font-bold text-primary shadow-lg transition-all hover:shadow-xl active:scale-[0.97]">
            Get Started <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </section>

    <BottomNav />
  </div>
);

export default Home;
