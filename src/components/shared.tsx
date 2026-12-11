import Link from 'next/link';
import Image from 'next/image';
import { photos } from '@/lib/photos';
import { services } from '@/lib/content';
export function ServicePanel() {
  return <div className="service-panel"><Image className="service-panel-photo" src={photos.serviceBackdrop.src} alt={photos.serviceBackdrop.alt} fill sizes="100vw" /><div className="service-overlay">{services.map(service => <article key={service.title}><h3>{service.title}</h3><p>{service.description}</p></article>)}</div></div>;
}
export function ContactBanner({ home = false }: { home?: boolean }) {
  const photo = home ? photos.homeBanner : photos.servicesBanner;
  return <section className="contact-banner"><div className="contact-banner-copy"><h2>{home ? 'Where To Next?' : <>Let’s Move<br />Your Project.</>}</h2><p>{home ? 'Tell us what’s moving and where it needs to land.' : 'Call (661) 361-7640 for trucking and aggregate supply—rock, gravel, and sand.'}</p><Link className="button dark" href="/contact/">Contact Us</Link></div><Image className="contact-banner-photo" {...photo} alt={photo.alt} sizes="(max-width: 540px) 100vw, 50vw" /></section>;
}
export function SiteFooter() {
  return <footer className="site-footer"><Link href="/" aria-label="Kelly Trucking Home"><Image src="/kelly-logo-white.svg" alt="Kelly Trucking LLC" width={400} height={187} /></Link><address>21215 Kratzmeyer Rd<br />Bakersfield, CA 93314</address><a className="footer-phone" href="tel:+16613617640">(661) 361-7640</a><p className="credit">Kelly Trucking LLC · On the job in California.</p><p className="credit">Website designed by Citryn</p></footer>;
}
