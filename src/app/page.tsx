import Link from "next/link";
import Image from "next/image";
import { Reveal } from "@/components/shared/reveal";
import { PublicFooter } from "@/components/layout/public-footer";
import { PublicHeader } from "@/components/layout/public-header";
import { CategoryShowcase, ServiceCategorySelect } from "@/components/marketplace/category-showcase";
import { ProviderShowcase } from "@/components/marketplace/provider-showcase";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  CircleDollarSign,
  Search,
  ShieldCheck,
  UsersRound,
  Wrench,
} from "lucide-react";

export default function Home() {
  return (
    <main>
      <PublicHeader />

      <section className="hero shell" aria-labelledby="hero-title">
        <Reveal className="hero-copy">
          <div className="eyebrow"><span /> A better way to get things done</div>
          <h1 id="hero-title">
            Good work starts
            <br />
            with the <em>right connection.</em>
          </h1>
          <p className="hero-description">
            Find capable people for the work that matters. One thoughtful place
            to discover services, compare options and move forward with confidence.
          </p>

          <form action="/explore" className="search-panel" role="search">
            <label className="search-field">
              <Search size={18} aria-hidden="true" />
              <span className="search-field-copy">
                <span className="field-caption">WHAT</span>
                <span className="sr-only">Search services and providers</span>
                <input name="q" placeholder="What do you need help with?" />
              </span>
            </label>
            <span className="search-divider" aria-hidden="true" />
            <ServiceCategorySelect />
            <button type="submit" className="search-button" aria-label="Search services"><Search size={19} /></button>
          </form>

          <div className="hero-proof">
            <span className="proof-icon"><ShieldCheck size={17} /></span>
            <span>Thoughtful discovery. Clear choices. Real progress.</span>
          </div>
          <div className="hero-actions">
            <Link className="hero-signup-link" href="/signup">Create a demo account <ArrowRight size={14} /></Link>
            <Link className="hero-guide-link" href="/guide"><BookOpen size={16} /> Follow the demo guide</Link>
          </div>
          <p className="hero-signup-note">Simulated signup — no real account, password, or payment is created.</p>
        </Reveal>

        <Reveal className="hero-visual" delay={0.12}>
        <div className="hero-art">
          <Image
            src="/images/hero/marketplace-hero.webp"
            alt="An electrician in a hard hat working carefully at an electrical panel"
            fill
            preload
            sizes="(max-width: 620px) 100vw, (max-width: 900px) 42vw, 48vw"
            className="hero-photo"
          />
          <div className="hero-photo-shade" aria-hidden="true" />
          <span className="hero-photo-kicker">SERVEHUB · SERVICE DISCOVERY</span>
          <div className="hero-photo-caption">
            <span className="photo-caption-icon"><Wrench size={17} /></span>
            <span>Skilled work, easier to find<small>One of our sample service areas</small></span>
          </div>
          <span className="hero-photo-index">SERVEHUB <span>/</span> DISCOVERY</span>
        </div>
        </Reveal>
      </section>

      <section className="category-section shell" id="categories" aria-labelledby="category-title">
        <div className="section-heading" data-reveal="true">
          <div>
            <p className="eyebrow muted-eyebrow">A world of services</p>
            <h2 id="category-title">Start with what you need.</h2>
          </div>
          <span className="category-note">Sample service areas · configurable by design</span>
        </div>
        <CategoryShowcase />
      </section>

      <section className="provider-section shell" id="providers" aria-labelledby="providers-title">
        <div className="section-heading" data-reveal="true">
          <div>
            <p className="eyebrow muted-eyebrow">A marketplace for people and services</p>
            <h2 id="providers-title">Meet the service teams.</h2>
          </div>
          <span className="category-note">Synthetic profiles · no real endorsements</span>
        </div>
        <ProviderShowcase />
      </section>

      <section className="intro-band" id="how-it-works">
        <div className="shell intro-inner" data-reveal="true">
          <span className="intro-mark"><ArrowDown size={18} /></span>
          <p>From the everyday to the once-in-a-while, ServeHub makes it easier to find the people and services that help your plans take shape.</p>
          <span className="intro-signature">Less searching. More doing.</span>
        </div>
      </section>

      <section className="capability-section shell" id="capabilities" aria-labelledby="capability-title">
        <div className="capability-heading" data-reveal="true">
          <div>
            <p className="eyebrow muted-eyebrow">A connected marketplace model</p>
            <h2 id="capability-title">One platform. Three clear perspectives.</h2>
          </div>
          <p>See how discovery, service delivery, and marketplace operations connect—without hiding the business rules behind the interface.</p>
        </div>
        <div className="capability-grid" data-reveal-stagger="true">
          <article className="capability-card" data-reveal="true">
            <span className="capability-icon"><UsersRound size={19} /></span>
            <p className="capability-index">01 / CUSTOMER</p>
            <h3>Find work that fits.</h3>
            <p>Search sample services, compare provider profiles, request a date, and follow a booking through a simulated checkout.</p>
            <Link href="/demo#customer-demo">Explore customer view <ArrowRight size={14} /></Link>
          </article>
          <article className="capability-card" data-reveal="true">
            <span className="capability-icon"><BriefcaseBusiness size={19} /></span>
            <p className="capability-index">02 / PROVIDER</p>
            <h3>Manage the service journey.</h3>
            <p>Maintain listings and availability, respond to requests, update service progress, and inspect earnings from demo transactions.</p>
            <Link href="/demo#provider-demo">Explore provider view <ArrowRight size={14} /></Link>
          </article>
          <article className="capability-card" data-reveal="true">
            <span className="capability-icon"><ChartNoAxesCombined size={19} /></span>
            <p className="capability-index">03 / ADMINISTRATION</p>
            <h3>See and shape operations.</h3>
            <p>Review synthetic provider profiles, monitor bookings and transactions, configure service charges, and track record-based activity.</p>
            <Link href="/demo#admin-demo">Explore admin view <ArrowRight size={14} /></Link>
          </article>
        </div>
        <div className="capability-economics" data-reveal="true">
          <span className="capability-icon"><CircleDollarSign size={19} /></span>
          <div><strong>Business rules stay visible.</strong><p>Administrators can preview a customer-paid fee or provider-deducted commission. Each simulated transaction keeps the fee settings used at checkout.</p></div>
          <Link className="text-link" href="/demo#admin-demo">View fee controls <ArrowRight size={14} /></Link>
        </div>
        <p className="capability-disclaimer" data-reveal="true"><ShieldCheck size={14} /> Demonstration only: accounts, reviews, provider review states, and transactions are synthetic and stored in this browser. No real identity checks or payments are processed.</p>
      </section>

      <section className="trust-section shell" id="trust">
        <div className="trust-copy" data-reveal="true">
          <p className="eyebrow muted-eyebrow">Built for better outcomes</p>
          <h2>Every good project deserves a good start.</h2>
        </div>
        <div className="trust-note" data-reveal="true">
          <p>ServeHub brings service discovery and provider experiences into one clear, considered marketplace.</p>
          <Link className="text-link" href="#how-it-works">See how the platform works <ArrowRight size={16} /></Link>
        </div>
      </section>

      <PublicFooter />
    </main>
  );
}
