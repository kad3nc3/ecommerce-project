"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ProductCard } from "./components";
import { SiteHeader } from "./SiteHeader";
import { RecentlyViewed } from "./RecentlyViewedProducts";
import { addProductToCart, changeCartQuantity, getCartStockIssues, getCartSubtotal, MAX_CART_SUBTOTAL, readCart, type CartState, writeCart } from "./cart";
import { getTotalStock, getVariantStock, products, type ProductCategory } from "../products";

const topBarPhrases = ["The art of everyday wear", "Meticulous fits", "Quiet details"];
const categories: ProductCategory[] = ["Tees", "Hoodies", "Shorts", "Sets"];
const categoryImages: Record<ProductCategory, string> = {
  Tees: "/archives sakura worn-optimized.jpg",
  Hoodies: "/archives-jacket-worn-optimized.jpg",
  Shorts: "/archives-shorts.jpg",
  Sets: "/doodle hoodie worn-optimized.jpg",
};

const campaigns = [
  { label: "Everyday wear", eyebrow: "01 / THE EVERYDAY EDIT", headline: "The art of", emphasis: "everyday wear.", description: "Archives clothing made to stand out without saying too much.", image: "/archives-hero-optimized.jpg", alt: "Archives apparel worn against a dark city wall", href: "#shop", cta: "Explore the collection", portrait: false },
  { label: "Sakura", eyebrow: "02 / THE SAKURA STORY", headline: "A quieter kind", emphasis: "of statement.", description: "A graphic with room to breathe. Easy to wear, hard to forget.", image: "/archives sakura worn-optimized.jpg", alt: "Archives Sakura tee worn as an everyday look", href: "/products/archives-sakura-tee", cta: "Discover the Sakura tee", portrait: true },
  { label: "Doodle set", eyebrow: "03 / MADE TO MOVE", headline: "Wear it", emphasis: "your way.", description: "Off-duty comfort with a point of view, from top to bottom.", image: "/doodle hoodie worn-optimized.jpg", alt: "Archives Doodle set worn outdoors", href: "/products/archives-doodle-set", cta: "Discover the Doodle set", portrait: true },
] as const;

export default function Home() {
  const [cart, setCart] = useState<CartState>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ProductCategory | "All">("All");
  const [availability, setAvailability] = useState("all");
  const [priceFilter, setPriceFilter] = useState("all");
  const [sortBy, setSortBy] = useState("featured");
  const [activeCampaign, setActiveCampaign] = useState(0);
  useEffect(() => { const sync = () => setCart(readCart()); sync(); window.addEventListener("archives-cart-updated", sync); return () => window.removeEventListener("archives-cart-updated", sync); }, []);
  useEffect(() => { const items = document.querySelectorAll<HTMLElement>("[data-reveal]"); const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); } }), { threshold: 0.16 }); items.forEach((item) => observer.observe(item)); return () => observer.disconnect(); }, [query, category, availability, priceFilter, sortBy]);
  useEffect(() => { const story = document.getElementById("story"); if (!story || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; const observer = new IntersectionObserver(([entry]) => { if (!entry.isIntersecting) return; story.querySelectorAll<HTMLElement>("[data-story-item]").forEach((item, index) => item.animate([{ opacity: 0, transform: "translateY(32px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 700, delay: index * 140, easing: "cubic-bezier(.22,1,.36,1)", fill: "both" })); observer.disconnect(); }, { threshold: 0.35 }); observer.observe(story); return () => observer.disconnect(); }, []);
  const cartItems = useMemo(() => Object.entries(cart).flatMap(([key, quantity]) => { const [id, size, color] = key.split(":"); const product = products.find((item) => item.id === Number(id)); return product ? [{ key, product, quantity, size, color }] : []; }), [cart]);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = getCartSubtotal(cart);
  const cartNeedsReview = getCartStockIssues(cart).length > 0 || subtotal > MAX_CART_SUBTOTAL;
  const campaign = campaigns[activeCampaign];
  const filteredProducts = products.filter((product) => {
    const stock = getTotalStock(product);
    const matchesSearch = `${product.name} ${product.description}`.toLowerCase().includes(query.toLowerCase());
    const matchesCategory = category === "All" || product.category === category;
    const matchesAvailability = availability === "all" || (availability === "in-stock" ? stock > 0 : stock === 0);
    const matchesPrice = priceFilter === "all" || (priceFilter === "under-500" ? product.price < 500 : priceFilter === "500-999" ? product.price >= 500 && product.price < 1000 : product.price >= 1000);
    return matchesSearch && matchesCategory && matchesAvailability && matchesPrice;
  }).sort((a, b) => sortBy === "price-asc" ? a.price - b.price : sortBy === "price-desc" ? b.price - a.price : sortBy === "name" ? a.name.localeCompare(b.name) : 0);
  const add = (id: number) => { if (addProductToCart(id) === "added") setCartOpen(true); };
  const changeQuantity = (key: string, delta: number) => { const next = changeCartQuantity(cart, key, delta); if (next !== cart) writeCart(next); };
  const browseCategory = (nextCategory: ProductCategory) => {
    setCategory(nextCategory);
    setQuery("");
    setAvailability("all");
    setPriceFilter("all");
    setSortBy("featured");
    document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
  };

  return <main className="home-page relative mx-auto min-h-screen max-w-[1440px] overflow-hidden bg-white px-[18px] pt-[14px] text-[#171b2e] sm:px-[42px] sm:pt-[22px]">
    <div className="pointer-events-none absolute -right-40 top-64 h-[400px] w-[400px] rounded-full bg-[#b1b8f7]/25 blur-sm" />
    <div className="announcement-bar relative z-10 -mx-[18px] -mt-[14px] mb-[14px] overflow-hidden border-b border-white/10 bg-[#0d1420] py-3 text-[10px] font-semibold uppercase tracking-[.14em] sm:-mx-[42px] sm:-mt-[22px] sm:mb-[22px]">
      <div className="marquee-mask"><div className="marquee-track">{[0, 1].map((repeat) => <div key={repeat} className="marquee-group" aria-hidden={repeat === 1}>{topBarPhrases.map((phrase) => <span key={phrase} className="shrink-0 whitespace-nowrap">{phrase}</span>)}</div>)}</div></div>
    </div>
    <SiteHeader cartCount={cartCount} onCartClick={() => setCartOpen(true)} />

    <section id="top" className={`campaign-hero ${campaign.portrait ? "campaign-hero--portrait" : ""}`} aria-label="Featured Archives stories">
      <div className={`campaign-photo ${campaign.portrait ? "campaign-photo--portrait" : ""}`} key={campaign.image}><img src={campaign.image} alt={campaign.alt} fetchPriority={activeCampaign === 0 ? "high" : undefined} /></div>
      <div className="campaign-shade" />
      <div className="campaign-copy" key={campaign.eyebrow}><p className="site-kicker">{campaign.eyebrow}</p><h1><span>{campaign.headline}</span><em>{campaign.emphasis}</em></h1><p className="campaign-description">{campaign.description}</p><div className="campaign-links"><Link href={campaign.href} className="campaign-cta">{campaign.cta}<span aria-hidden="true">↗</span></Link><a href="#story" className="campaign-story">Why Archives <span aria-hidden="true">↓</span></a></div></div>
      <div className="campaign-rail" role="group" aria-label="Choose a featured story">{campaigns.map((item, index) => <button type="button" key={item.label} onClick={() => setActiveCampaign(index)} aria-pressed={activeCampaign === index} className={activeCampaign === index ? "is-active" : ""}><span className="campaign-rail-index">0{index + 1}</span><span className="campaign-rail-name">{item.label}</span><span className="campaign-rail-line" /></button>)}</div>
    </section>

    <section data-reveal className="marquee-band reveal relative z-[1] overflow-hidden border-y py-[18px] text-[8px] uppercase tracking-[1.1px] sm:text-[10px]"><div className="marquee-mask"><div className="marquee-track"><div className="marquee-group"><span>Made to be worn</span><i /><span>Meticulous fits</span><i /><span>Quiet details</span><i /></div><div className="marquee-group" aria-hidden="true"><span>Made to be worn</span><i /><span>Meticulous fits</span><i /><span>Quiet details</span><i /></div></div></div></section>
    <section id="categories" className="relative z-[1] px-[2%] pt-20 sm:px-[4%]">
      <div className="mb-7"><p className="mb-3 text-[10px] font-semibold uppercase tracking-[1.8px] text-[#9da3d8]">Find your fit</p><h2 className="text-[30px] tracking-[-1.5px] sm:text-[38px]">Shop by category.</h2></div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">{categories.map((item) => {
        const categoryProducts = products.filter((product) => product.category === item);
        return <button key={item} type="button" onClick={() => browseCategory(item)} className="group relative aspect-[4/5] overflow-hidden rounded-[22px] border border-[#1e2341]/15 bg-[#101a2b] text-left text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9da3d8] sm:aspect-[5/4]">
          <img src={categoryImages[item]} alt="" className="absolute inset-0 h-full w-full object-cover object-top transition duration-500 group-hover:scale-105" />
          <span className="absolute inset-0 bg-gradient-to-t from-[#050a14] via-[#050a14]/20 to-transparent" />
          <span className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-2"><span><span className="block text-[10px] font-semibold uppercase tracking-[1.3px] text-white/70">{categoryProducts.length} {categoryProducts.length === 1 ? "piece" : "pieces"}</span><span className="mt-1 block font-serif text-2xl sm:text-3xl">{item}</span></span><svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 shrink-0 fill-none stroke-current transition group-hover:translate-x-1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14m-6-6 6 6-6 6" /></svg></span>
        </button>;
      })}</div>
    </section>
    <section id="shop" data-reveal className="reveal relative z-[1] px-[2%] py-24 sm:px-[4%] sm:py-[105px]">
      <div className="mb-7 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="text-[32px] font-semibold tracking-[-2px] sm:text-[38px]">Essentials with a point of view.</h2>
        <div className="flex items-center gap-3 rounded-[14px] border border-[#1e2341]/10 bg-white/45 px-3.5 py-2.5 focus-within:border-[#8993d7]"><span className="text-sm text-[#8d91a0]">⌕</span><input aria-label="Search products" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the collection" className="w-36 bg-transparent text-xs outline-none placeholder:text-[#a8abb6] sm:w-44" /></div>
      </div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-y border-[#1e2341]/10 py-4 text-xs text-[#171b2e]">
        <div className="flex flex-wrap items-center gap-3 sm:gap-5"><span className="text-[#777c91]">Filter:</span>
          <label className="flex items-center gap-2">Category<select aria-label="Filter by category" value={category} onChange={(event) => setCategory(event.target.value as ProductCategory | "All")} className="max-w-[130px] cursor-pointer bg-transparent text-[#73778a] outline-none"><option value="All">All</option>{categories.map((item) => <option key={item} value={item}>{item}</option>)}</select></label>
          <label className="flex items-center gap-2">Availability<select aria-label="Filter by availability" value={availability} onChange={(event) => setAvailability(event.target.value)} className="max-w-[130px] cursor-pointer bg-transparent text-[#73778a] outline-none"><option value="all">All</option><option value="in-stock">In stock</option><option value="sold-out">Sold out</option></select></label>
          <label className="flex items-center gap-2">Price<select aria-label="Filter by price" value={priceFilter} onChange={(event) => setPriceFilter(event.target.value)} className="max-w-[130px] cursor-pointer bg-transparent text-[#73778a] outline-none"><option value="all">All</option><option value="under-500">Under ₱500</option><option value="500-999">₱500–₱999</option><option value="over-1000">₱1,000+</option></select></label>
        </div>
        <div className="flex items-center gap-3"><label className="flex items-center gap-2">Sort by:<select aria-label="Sort products" value={sortBy} onChange={(event) => setSortBy(event.target.value)} className="max-w-[155px] cursor-pointer bg-transparent text-[#73778a] outline-none"><option value="featured">Featured</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option><option value="name">Name: A to Z</option></select></label><span className="text-[#9699a4]">{filteredProducts.length} results</span></div>
      </div>
      <div className="mb-5 flex items-center justify-between text-[11px] text-[#9699a4]"><span>{products.reduce((sum, product) => sum + getTotalStock(product), 0)} pieces available across the collection</span>{(query || category !== "All" || availability !== "all" || priceFilter !== "all" || sortBy !== "featured") && <button type="button" onClick={() => { setQuery(""); setCategory("All"); setAvailability("all"); setPriceFilter("all"); setSortBy("featured"); }} className="underline underline-offset-4">Clear filters</button>}</div>
      <div className="grid gap-9 sm:grid-cols-3 sm:gap-[22px]">{filteredProducts.map((product, index) => <ProductCard key={product.id} product={product} index={index} onAdd={() => add(product.id)} />)}</div>
      {filteredProducts.length === 0 && <p className="rounded-[20px] bg-white/50 p-10 text-center text-sm text-[#777c91]">No pieces match these filters.</p>}
    </section>
    <section id="lookbook" data-reveal className="reveal relative z-[1] mx-auto w-[92%] max-w-5xl scroll-mt-6 overflow-hidden rounded-[28px] bg-[#171b2e]">
      <img src="/akosidogie.png" alt="Archives clothing worn outdoors" className="h-[380px] w-full object-cover object-top sm:h-[520px]" />
    </section>
    <section id="story" className="relative z-[1] grid scroll-mt-6 grid-cols-[40px_1fr] gap-5 border-t border-[#1e2341]/10 px-[2%] py-24 sm:grid-cols-[80px_1fr_1fr] sm:gap-[35px] sm:px-[4%]"><div data-story-item className="font-serif text-2xl text-[#9da3d8]">01</div><div data-story-item><p className="mb-4 text-[10px] font-bold uppercase tracking-[1.8px] text-[#8a8e9e]">WHY ARCHIVES</p><h2 className="text-[42px] leading-[.98] tracking-[-3px] sm:text-[46px]">Everyday wear,<br /><em className="font-serif font-medium">made timeless.</em></h2></div><p data-story-item className="col-start-2 max-w-[360px] self-end text-sm leading-[1.7] text-[#767b8c] sm:col-start-3">Archives is built on minimalist design and timeless construction. We create foundational pieces with meticulous fits, premium fabrics, and quiet details&mdash;clothing made to last beyond the trend.</p></section>
    {cartOpen && <div className="fixed inset-0 z-50 bg-[#171b2e]/20 backdrop-blur-sm" onClick={() => setCartOpen(false)}>
      <aside role="dialog" aria-label="Shopping cart" onClick={(event) => event.stopPropagation()} className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-[#fbfaf6] p-6 shadow-2xl sm:p-8">
        <div className="flex items-center justify-between"><div><p className="text-[10px] font-bold uppercase tracking-[1.8px] text-[#8a8e9e]">YOUR CART</p><h2 className="mt-2 text-3xl font-semibold tracking-[-1.5px]">{cartCount ? `${cartCount} piece${cartCount === 1 ? "" : "s"}` : "It’s quiet in here."}</h2></div><button type="button" aria-label="Close cart" onClick={() => setCartOpen(false)} className="grid h-10 w-10 place-items-center rounded-full border border-[#1e2341]/10 text-xl">×</button></div>
        {cartItems.length ? <>
          <div className="mt-8 flex-1 space-y-4 overflow-auto">{cartItems.map(({ key, product, quantity, size, color }) => <div key={key} className="flex gap-4 border-b border-[#1e2341]/10 pb-4">
            <div className="h-20 w-16 overflow-hidden rounded-xl bg-[#ddd]"><img src={product.image || "/archives-hero.jpg"} alt="" className="h-full w-full object-cover" /></div>
            <div className="flex-1"><div className="flex justify-between gap-3"><p className="text-sm font-medium">{product.name}</p><span className="text-sm">₱{(product.price * quantity).toFixed(2)}</span></div>{color && <p className="mt-1 text-xs text-[#73778a]">Color {color}</p>}{size && <p className="mt-1 text-xs text-[#73778a]">Size {size}</p>}<p className="mt-1 text-xs text-[#9699a4]">₱{product.price.toFixed(2)} each</p>
              <div className="mt-3 flex items-center gap-3 text-xs"><button type="button" aria-label={`Decrease ${product.name} quantity`} onClick={() => changeQuantity(key, -1)} className="grid h-6 w-6 place-items-center rounded-full border border-[#1e2341]/15">−</button><span>{quantity}</span><button type="button" aria-label={`Increase ${product.name} quantity`} disabled={quantity >= getVariantStock(product, size, color) || subtotal + product.price > MAX_CART_SUBTOTAL} onClick={() => changeQuantity(key, 1)} className="grid h-6 w-6 place-items-center rounded-full border border-[#1e2341]/15 disabled:cursor-not-allowed disabled:opacity-30">+</button></div>
            </div>
          </div>)}<RecentlyViewed compact onNavigate={() => setCartOpen(false)} /></div>
          <div className="border-t border-[#1e2341]/10 pt-5"><div className="flex justify-between text-sm"><span>Subtotal</span><strong>₱{subtotal.toFixed(2)}</strong></div><p className="mt-2 text-xs text-[#9699a4]">Cart limit: ₱{MAX_CART_SUBTOTAL.toLocaleString()}</p>{cartNeedsReview && <p role="alert" className="mt-3 text-xs text-[#9b4a42]">Adjust unavailable items or reduce your subtotal to continue.</p>}<button type="button" onClick={() => { window.location.href = cartNeedsReview ? "/cart" : "/checkout"; }} className="mt-5 w-full rounded-[14px] bg-[#171b2e] px-5 py-4 text-xs font-semibold text-white transition hover:bg-[#303653]">{cartNeedsReview ? "Review cart" : "Continue to checkout"}</button><p className="mt-3 text-center text-[11px] text-[#9699a4]">Shipping and taxes calculated at checkout.</p></div>
        </> : <div className="mt-6 min-h-0 flex-1 overflow-y-auto">
          <div className="flex flex-col items-center border-b border-[#1e2341]/10 px-3 py-10 text-center">
            <span className="grid h-12 w-12 place-items-center rounded-full border border-[#1e2341]/25 text-[#171b2e]"><svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-none stroke-current" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 8h15l-1 12h-13l-1-12Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /></svg></span>
            <p className="mt-4 text-sm font-medium">Your cart is empty.</p>
            <a href="#shop" onClick={() => setCartOpen(false)} className="mt-6 rounded-full bg-[#f6f8ff] px-6 py-3 text-xs font-semibold text-[#0d1420] transition hover:bg-[#dce4f4]">Continue shopping</a>
          </div>
          <RecentlyViewed compact onNavigate={() => setCartOpen(false)} />
        </div>}
      </aside>
    </div>}
  </main>;
}
