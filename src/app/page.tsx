import { photos } from '@/lib/photos';
import Link from 'next/link';
import Image from 'next/image';
import { ContactBanner } from '@/components/shared';
import { ServiceCards } from '@/components/service-cards';
import { HeroVideo } from '@/components/hero-video';
import { StructuredData } from '@/components/structured-data';
export default function Home() {
  return <>
    <StructuredData path="/" />
    <section className="hero"><Image className="hero-photo" src={photos.hero.src} alt={photos.hero.alt} fill priority sizes="100vw" /><HeroVideo /><div className="hero-scrim" /><div className="hero-content"><h1>Kelly<br />Trucking LLC</h1><p className="slogan">Built To Haul. Driven To Deliver.</p><p className="hero-description">Material supply and dump-truck hauling. Dirt, rock, gravel, sand, and asphalt—from Bakersfield to your next jobsite.</p><Link className="button light" href="/contact/">Contact Us</Link></div></section>
    <section className="materials-section"><div className="section-heading"><h2>Materials.<br />Delivered.</h2><p>Buy materials and get them where they need to go. Kelly Trucking supplies and hauls dirt, rock, gravel, sand, and asphalt, with cut-and-fill and site preparation services for projects across Kern County and beyond.</p></div><ServiceCards /></section>
    <section className="jobsite"><div className="panorama"><Image {...photos.panorama} alt={photos.panorama.alt} sizes="100vw" /></div><div className="gallery"><h2>On The Job.</h2><p className="gallery-intro">Kelly trucks on the job: delivering asphalt, working alongside paving crews, and keeping material moving.</p><div className="photo-grid">{[
      { photo: photos.delivery, caption: 'Delivering asphalt where the paving crew needs it.' },
      { photo: photos.branding, caption: 'The Kelly name, on the trucks doing the work.' },
      { photo: photos.site, caption: 'Another load delivered to keep the job moving.' },
    ].map(({ photo, caption }) => <figure key={photo.src}><Image {...photo} alt={photo.alt} sizes="(max-width: 800px) 100vw, 33vw" /><figcaption>{caption}</figcaption></figure>)}</div><Link className="button light" href="/services/">Explore Services</Link></div></section>
    <ContactBanner home />
  </>;
}
