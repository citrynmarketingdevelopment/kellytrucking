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
    <section className="hero"><Image className="hero-photo" src={photos.hero.src} alt={photos.hero.alt} fill priority sizes="100vw" /><HeroVideo /><div className="hero-scrim" /><div className="hero-content"><h1>Kelly<br />Trucking LLC</h1><p className="slogan">Built To Haul. Driven To Deliver.</p><p className="hero-description">Hauling rock, gravel, and sand—from Bakersfield to your next jobsite.</p><Link className="button light" href="/contact/">Contact Us</Link></div></section>
    <section className="materials-section"><div className="section-heading"><h2>Aggregates.<br />Delivered.</h2><p>Kelly Trucking hauls rock, gravel, and sand across Kern County and beyond. We also supply aggregates, coordinating the materials and delivery schedule around your project.</p></div><ServiceCards /></section>
    <section className="jobsite"><div className="panorama"><Image {...photos.panorama} alt={photos.panorama.alt} sizes="100vw" /></div><div className="gallery"><h2>On The Job.</h2><p className="gallery-intro">Kelly trucks on the job: working alongside crews and keeping material moving.</p><div className="photo-grid">{[
      { photo: photos.unloading, caption: 'Material moving from the tailgate to the job.' },
      { photo: photos.branding, caption: 'The Kelly name, on the trucks doing the work.' },
      { photo: photos.crew, caption: 'Working alongside the crew to keep loads moving.' },
    ].map(({ photo, caption }) => <figure key={photo.src}><Image {...photo} alt={photo.alt} sizes="(max-width: 800px) 100vw, 33vw" /><figcaption>{caption}</figcaption></figure>)}</div><Link className="button light" href="/services/">Explore Services</Link></div></section>
    <ContactBanner home />
  </>;
}
