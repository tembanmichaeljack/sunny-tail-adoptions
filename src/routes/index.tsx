import { Link, createFileRoute } from "@tanstack/react-router";
import { PawPrint } from "lucide-react";

import heroImage from "@/assets/hero-front.png";
import { AdoptionProcess } from "@/components/adoption-process";
import { ContactActions } from "@/components/contact-actions";
import { PuppyCard } from "@/components/puppy-card";
import { SectionHeading } from "@/components/section-heading";
import { Testimonials } from "@/components/testimonials";
import { Button } from "@/components/ui/button";
import { puppies } from "@/data/puppies";
import { site } from "@/data/site";

const title = "Golden Retriever Puppies for Sale | Golden Sunny Tail";
const description =
  "Find Golden Retriever puppies for sale at Golden Sunny Tail. Compare puppy photos, ages and prices, read our health guarantee, and ask about availability.";
const canonicalUrl = "https://www.sunnytailadoption.com/";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: canonicalUrl },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Golden Sunny Tail" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: canonicalUrl }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Golden Sunny Tail",
          url: canonicalUrl,
          description,
        }),
      },
    ],
  }),
  component: Home,
});

function Home() {
  const featured = puppies.slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-cream">
        <span
          aria-hidden
          className="animate-float-drift pointer-events-none absolute -top-24 -left-20 size-72 rounded-full bg-primary/15 blur-3xl"
        />
        <span
          aria-hidden
          className="animate-float-slow pointer-events-none absolute top-1/3 -right-16 size-80 rounded-full bg-accent/60 blur-3xl"
        />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
              {site.location}
            </p>
            <h1 className="mt-4 text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
              Find your Golden Retriever companion.
            </h1>
            <p className="text-balance-pretty mt-5 max-w-xl text-lg text-muted-foreground">
              Explore puppy photos and profiles, then text Golden Sunny Tail or send an order request to discuss the right puppy for your home.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to="/puppies">Browse available puppies</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/adoption">How adoption works</Link>
              </Button>
            </div>
            <div className="mt-4">
              <ContactActions emphasis="hero" />
            </div>

          </div>

          <div className="relative">
            <div className="animate-float-slow">
              <img
                src={heroImage}
                fetchPriority="high"
                alt="A young Golden Retriever puppy smiling on a cobblestone path"
                width={1600}
                height={1008}
                className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-lift"
              />
            </div>

            <div className="animate-float-soft absolute -bottom-6 -left-4 flex items-center gap-3 rounded-2xl border border-border bg-card/95 px-4 py-3 shadow-lift backdrop-blur sm:-left-8">
              <span className="flex size-10 items-center justify-center rounded-xl bg-accent text-primary">
                <PawPrint className="size-5" />
              </span>
              <div>
                <p className="font-display text-sm text-foreground">Puppies available now</p>
                <p className="text-xs text-muted-foreground">Reserve with a details request</p>
              </div>
            </div>


          </div>

        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto w-full max-w-6xl px-5">
          <SectionHeading
            eyebrow="Available now"
            title="Meet a few of our puppies"
            description="Tap Details on any puppy for their full profile and order form."
          />
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((puppy) => (
              <PuppyCard key={puppy.id} puppy={puppy} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button asChild size="lg" variant="outline">
              <Link to="/puppies">See all puppies</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16"><div className="mx-auto max-w-6xl px-5"><h2 className="text-3xl">Meet your puppy before paying</h2><p className="mt-4 text-muted-foreground">Ask us to arrange a visit or video call to see your puppy with its mother before making a payment.</p><div className="mt-6"><ContactActions /></div></div></section>
      <AdoptionProcess />
      <Testimonials />
    </>
  );
}
