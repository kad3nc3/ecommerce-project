import Link from "next/link";

function OrbitFace({ side }: { side: "front" | "back" }) {
  const pathId = `archives-footer-orbit-${side}`;
  return <div className={`footer-orbit-face footer-orbit-face--${side}`}><svg className="footer-orbit-ring" viewBox="0 0 160 160"><defs><path id={pathId} d="M 80,80 m -62,0 a 62,62 0 1,1 124,0 a 62,62 0 1,1 -124,0" /></defs><text><textPath href={`#${pathId}`}>ARCHIVES APPAREL · THE ART OF EVERYDAY WEAR · </textPath></text></svg><span>a</span></div>;
}

function FooterOrbit() {
  return <div className="footer-orbit" aria-hidden="true"><div className="footer-orbit-coin"><div className="footer-orbit-edge" /><OrbitFace side="front" /><OrbitFace side="back" /></div></div>;
}

export function SiteFooter() {
  return <footer className="site-footer">
    <div className="site-footer-top"><div><p className="site-kicker">ARCHIVES / APPAREL</p><p className="site-footer-statement">Made to be worn.<br /><em>Made to stay.</em></p></div><div className="site-footer-links"><div><span>Explore</span><Link href="/#shop">The collection</Link><Link href="/#categories">Categories</Link><Link href="/faq">FAQ</Link></div><div><span>Connect</span><Link href="/contact">Contact us</Link><a href="https://www.instagram.com/archives.apparel/?hl=en" target="_blank" rel="noreferrer">Instagram ↗</a><a href="https://www.facebook.com/archives.apparel/" target="_blank" rel="noreferrer">Facebook ↗</a><a href="https://www.tiktok.com/@archivesclothing" target="_blank" rel="noreferrer">TikTok ↗</a></div></div><FooterOrbit /></div>
    <div className="site-footer-bottom"><Link href="/" className="site-footer-wordmark">archives.</Link><span>THE ART OF EVERYDAY WEAR</span><span>© {new Date().getFullYear()} ARCHIVES APPAREL</span></div>
  </footer>;
}
