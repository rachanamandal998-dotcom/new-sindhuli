import { Link } from "react-router-dom";
import { ArrowRight, MapPin, ShoppingBag, Sparkles, Star, Truck, Shield, Clock } from "lucide-react";


import heroImage from "../assets/hero-market.jpg";
import { vendors, products } from "../data/mockData";
import TopNav from "../component/TopNav";
import SearchBar from "../component/SearchBar";
import CategoryScroll from "../component/CategoryScroll";
import BottomNav from "../component/BottomNav";

import "./Home.css";

const stats = [
  { icon: ShoppingBag, label: "500+ Products", desc: "Curated locally" },
  { icon: Truck, label: "Fast Delivery", desc: "Same day available" },
  { icon: Shield, label: "Trusted Vendors", desc: "Verified sellers" },
  { icon: Clock, label: "24/7 Support", desc: "Always available" },
];

const Home = () => (
  <div className="home">
    <TopNav />

    {/* ── HERO ── */}
    <section className="home-hero">
      <div className="home-hero__bg">
        <img src={heroImage} alt="Sindhuli Bazar marketplace" className="home-hero__bg-img" width={1920} height={1080} />
        <div className="home-hero__bg-overlay" />
      </div>

      <div className="home-hero__container">
        <div className="home-hero__mobile-brand">
          <div className="home-hero__brand-row">
            <span className="home-hero__brand-white">Sindhuli</span>
            <span className="home-hero__brand-orange">Bazar</span>
          </div>
          <div className="home-hero__location">
            <MapPin size={12} />
            <span>Sindhuli, Nepal</span>
          </div>
        </div>

        <div className="home-hero__content">
          <div className="home-hero__badge">
            <Sparkles size={12} className="home-hero__badge-icon" />
            Your Local Marketplace
          </div>

          <h1 className="home-hero__title">
            Shop <span className="home-hero__title-accent">Local,</span><br />
            Live <span className="home-hero__title-accent">Better</span>
          </h1>

          <p className="home-hero__subtitle">
            Discover the best products from trusted vendors in Sindhuli — electronics, fashion, fresh produce & more, delivered to your door.
          </p>

          <div className="home-hero__actions">
            <Link to="/explore" className="home-hero__cta btn-gradient">
              <ShoppingBag size={16} />
              Explore Market
              <ArrowRight size={14} />
            </Link>
            <button className="home-hero__cta-secondary">
              Browse Vendors
            </button>
          </div>
        </div>

        <div className="home-hero__search-wrap">
          <SearchBar />
        </div>
      </div>
    </section>

    {/* ── STATS ── */}
    <section className="home-stats">
      <div className="home-stats__grid">
        {stats.map((s) => (
          <div key={s.label} className="home-stats__card">
            <div className="home-stats__icon-wrap">
              <s.icon size={18} className="home-stats__icon" />
            </div>
            <div className="home-stats__info">
              <p className="home-stats__label">{s.label}</p>
              <p className="home-stats__desc">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* ── CATEGORIES ── */}
    <section className="home-section home-section--categories">
      <h2 className="home-section__title">Shop by Category</h2>
      <CategoryScroll />
    </section>

    {/* ── FEATURED VENDORS ── */}
    <section className="home-section home-section--vendors">
      <div className="home-section__header">
        <h2 className="home-section__title">Top Vendors</h2>
        <Link to="/explore" className="home-section__see-all">
          See all <ArrowRight size={14} />
        </Link>
      </div>
      <div className="home-vendors__grid">
        {vendors.slice(0, 6).map((v) => (
          <div key={v.id} className="home-vendor-card">
            <div className="home-vendor-card__img-wrap">
              <img src={v.image} alt={v.name} className="home-vendor-card__img" loading="lazy" />
            </div>
            <div className="home-vendor-card__body">
              <p className="home-vendor-card__name">{v.name}</p>
              <div className="home-vendor-card__meta">
                <span className="home-vendor-card__rating">
                  <Star size={11} className="home-vendor-card__rating-star" />
                  <span className="home-vendor-card__rating-num">{v.rating}</span>
                </span>
                <span className="home-vendor-card__time">• {v.deliveryTime}</span>
              </div>
              {v.freeDelivery && (
                <span className="home-vendor-card__free-tag">Free Delivery</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* ── TRENDING ── */}
    <section className="home-section home-section--trending">
      <div className="home-section__header">
        <h2 className="home-section__title">Trending Now</h2>
        <Link to="/explore" className="home-section__see-all">
          View all <ArrowRight size={14} />
        </Link>
      </div>
      <div className="home-trending__track">
        {products.slice(0, 6).map((p) => (
          <div key={p.id} className="home-trending__card">
            <div className="home-trending__img-wrap">
              <img src={p.image} alt={p.name} className="home-trending__img" loading="lazy" />
              <div className="home-trending__rating-badge">
                <Star size={9} className="home-trending__rating-star" />
                <span className="home-trending__rating-num">{p.rating}</span>
              </div>
            </div>
            <div className="home-trending__body">
              <p className="home-trending__name">{p.name}</p>
              <p className="home-trending__vendor">{p.vendor}</p>
              <p className="home-trending__price">Rs {p.price.toLocaleString()}</p>
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* ── CTA ── */}
    <section className="home-cta">
      <div className="home-cta__banner btn-gradient">
        <div className="home-cta__blob-top" />
        <div className="home-cta__blob-bottom" />
        <div className="home-cta__inner">
          <h2 className="home-cta__title">
            Become a Vendor on<br />Sindhuli Bazar
          </h2>
          <p className="home-cta__desc">
            Join hundreds of local sellers and reach thousands of customers in your area.
          </p>
          <button className="home-cta__btn">
            Get Started <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </section>

    <BottomNav />
  </div>
);

export default Home;
