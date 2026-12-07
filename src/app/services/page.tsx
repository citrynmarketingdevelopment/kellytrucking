import { photos } from '@/lib/photos';
import { pageMetadata } from '@/lib/seo';
import { StructuredData } from '@/components/structured-data';
import Image from 'next/image';
import { ContactBanner, ServicePanel } from '@/components/shared';
export const metadata = pageMetadata('/services/');
export default function Services() {
  return <>
    <StructuredData path="/services/" />
    <section className="page-intro"><h1>Our Services.</h1><p>Kelly Trucking hauls rock, gravel, and sand for projects across Kern County and beyond. Book trucking or arrange aggregate supply and delivery with our dispatch team.</p></section>
    <div className="services-wrap"><ServicePanel /></div>
    <section className="fleet-section"><Image {...photos.fleet} alt={photos.fleet.alt} sizes="(max-width: 900px) 100vw, 50vw" /><div><h2>Trucking<br />Services.</h2><p className="fleet-types">Transfer Trucks · Bottom Dumps · Rock Trucks</p><p>Hauling rock, gravel, and sand from the source to your jobsite. We coordinate the truck, load, route, and delivery schedule with your crew.</p><p>Share the material, quantity, pickup and delivery locations, site access, and preferred timing so dispatch can plan your next haul.</p></div></section>
    <section className="supply-section"><div><h2>Aggregates<br />We Supply.</h2><ul className="materials-list">{['Rock', 'Gravel', 'Sand'].map(item => <li key={item}>{item}</li>)}</ul></div><div><p>Source aggregates for construction and landscaping. Tell us the material type, quantity, specifications, and destination so we can discuss supply, hauling, and pricing.</p><p>Coordinate your materials and trucking together, with delivery planned around access and the needs of your crew.</p><Image {...photos.supply} alt={photos.supply.alt} sizes="(max-width: 900px) 100vw, 50vw" /></div></section>
    <section className="work-section"><h2>How We Work.</h2><div className="work-grid">{[
      ['Quality & Value', 'Materials suited to your job, consistent supply, and competitive pricing. We work with you to match the load and delivery plan to your project.'],
      ['Clear Communication', 'Personal service, honest expectations, and coordination from the first call through delivery. We build working relationships around your schedule and your crew.'],
      ['Safe & Responsible Work', 'Safety and environmental responsibility belong in the plan. We review site access, unloading conditions, and delivery needs before material moves.'],
    ].map(([title, copy]) => <article key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div></section><ContactBanner />
  </>;
}
