import { MapPin, Sparkles } from "lucide-react";
import SearchBar from "../component/SearchBar";
import CategoryScroll from "../component/CategoryScroll";

import "./HeroSection.css";

const HeroSection = () => (
  <section className="hero">
    <div className="hero__blob-top" />
    <div className="hero__blob-bottom" />

    <div className="hero__container">
      <div className="hero__mobile-brand">
        <div className="hero__brand-row">
          <span className="hero__brand-primary">Sindhuli</span>
          <span className="hero__brand-secondary">Bazar</span>
        </div>
        <div className="hero__location">
          <MapPin size={12} className="hero__location-icon" />
          <span>Sindhuli, Nepal</span>
        </div>
      </div>

      <div className="hero__desktop-headline">
        <div className="hero__badge">
          <Sparkles size={12} />
          Fresh deals every day
        </div>
        <h1 className="hero__title">
          Discover <span className="hero__title-accent">Local Products</span>
          <br className="hidden lg:block" />
          Delivered to Your Door
        </h1>
        <p className="hero__subtitle">
          Shop from trusted vendors in Sindhuli — fresh produce, electronics, fashion & more.
        </p>
      </div>

      <div className="hero__mobile-headline">
        <div className="hero__badge hero__badge--mobile">
          <Sparkles size={10} />
          Fresh deals every day
        </div>
        <h1 className="hero__mobile-title">
          Discover <span className="hero__title-accent">Local Products</span> Near You
        </h1>
      </div>

      <div className="hero__search-wrapper">
        <SearchBar />
      </div>

      <div className="hero__categories">
        <CategoryScroll />
      </div>
    </div>
  </section>
);

export default HeroSection;
