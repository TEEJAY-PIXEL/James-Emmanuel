import {pageMetadata} from "@/lib/entity-seo";
import SiteHeader from "@/app/components/site-header";
import SiteFooter from "@/app/components/site-footer";
import policy from "../../data/privacy-policy.json";

export default function PrivacyPolicyPage(){return <main className="site-shell legal-page"><SiteHeader /><section className="legal-hero"><p className="eyebrow">YOUR INFORMATION</p><h1>{policy.title}</h1><p>{policy.intro}</p><small>Last updated: {policy.lastUpdated}</small></section><article className="legal-content">{policy.sections.map(s=><section key={s.heading}><h2>{s.heading}</h2><p>{s.body}</p></section>)}<p className="legal-contact">Contact: <a href={`mailto:${policy.contactEmail}`}>{policy.contactEmail}</a></p></article><SiteFooter /></main>}

export const metadata=pageMetadata("/privacy-policy","Privacy Policy | James Emmanuel","How James Emmanuel handles website and inquiry information.");
