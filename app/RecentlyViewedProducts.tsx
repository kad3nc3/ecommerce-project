"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { products } from "../products";
import { readRecentlyViewed } from "./recentlyViewed";

export function RecentlyViewed({ compact = false, onNavigate }: { compact?: boolean; onNavigate?: () => void }) {
  const [slugs, setSlugs] = useState<string[]>([]);

  useEffect(() => { setSlugs(readRecentlyViewed()); }, []);

  const recentProducts = slugs.flatMap((slug) => {
    const product = products.find((item) => item.slug === slug);
    return product ? [product] : [];
  });

  return <section aria-labelledby={compact ? "bag-recent-title" : "cart-recent-title"} className={`${compact ? "mt-7 border-t border-[#1e2341]/10 pt-7" : "mt-16 border-t border-[#1e2341]/10 pt-10"}`}>
    <p className="mb-2 text-[10px] font-bold uppercase tracking-[1.8px] text-[#9da3d8]">Your browsing history</p>
    <h2 id={compact ? "bag-recent-title" : "cart-recent-title"} className={`${compact ? "text-xl" : "text-3xl"} mb-5 font-serif tracking-[-.6px]`}>Recently viewed</h2>
    {recentProducts.length ? <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-4 sm:gap-4">{recentProducts.map((product) => <Link key={product.id} href={`/products/${product.slug}`} onClick={onNavigate} className={`${compact ? "w-[150px]" : "w-[170px] sm:w-[205px]"} group shrink-0 snap-start`}><span className="block aspect-[4/5] overflow-hidden rounded-[12px] border border-[#B8B2A7] bg-[#F7F5F0]"><img src={product.image || "/archives-hero-optimized.jpg"} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /></span><span className="mt-3 block truncate text-xs font-medium">{product.name}</span><span className="mt-1 block text-xs text-[#9da6b8]">{"\u20b1"}{product.price.toFixed(2)}</span></Link>)}</div> : <p className="pb-5 text-xs leading-5 text-[#9da6b8]">Open a product to see it here.</p>}
  </section>;
}
