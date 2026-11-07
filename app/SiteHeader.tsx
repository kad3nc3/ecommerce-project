"use client";

import Link from "next/link";

type SiteHeaderProps = {
  cartCount?: number;
  onCartClick?: () => void;
};

export function SiteHeader({ cartCount, onCartClick }: SiteHeaderProps) {
  return <header className="site-header" id="site-header">
    <Link href="/" className="site-wordmark" aria-label="Archives home"><span className="brand-icon" aria-hidden="true" />archives<span className="site-wordmark-dot">.</span></Link>
    <nav className="site-nav" aria-label="Main navigation"><Link href="/#shop">Shop all</Link><Link href="/contact">Contact us</Link><Link href="/faq">FAQ</Link></nav>
    <div className="site-actions">
      <Link href="/account" className="site-account" aria-label="Customer account"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="3.5" /><path d="M5.5 20c.4-4 2.55-6 6.5-6s6.1 2 6.5 6" /></svg><span>Account</span></Link>
      {onCartClick ? <button type="button" className="site-cart" onClick={onCartClick}>Bag <span>{cartCount ?? 0}</span></button> : <Link href="/cart" className="site-cart">Bag <span aria-hidden="true">↗</span></Link>}
    </div>
  </header>;
}
